"""Run with Python 3.11+ and a populated Cargo cache. See README.md."""
import json
import re
import subprocess
import sys
import tomllib
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else HERE.parents[1] / "mr-moqui"
HELPER = ROOT / "helpers/mr-gpl-helper"
THREE = ROOT / "runtime/components/addon/mr-three"
WEB = ROOT / "runtime/components/base/webroot"
LIBS = WEB / "screen/webroot/libs"
GITHUB = "https://github.com/moqui/"


def revision(path):
    def git(*args):
        return subprocess.check_output(["git", *args], cwd=path, text=True).strip()
    if git("status", "--porcelain", "--untracked-files=no"):
        raise ValueError(f"Commit changes in {path} before recording a snapshot")
    return git("rev-parse", "HEAD")


repositories = {"mr-gpl-helper": HELPER, "mr-three": THREE, "mr-moqui": ROOT}
revisions = {repo: revision(repositories[repo]) for repo in ("mr-moqui", "mr-gpl-helper", "mr-three")}
sources = {}
records = {}
consumers = defaultdict(set)


def source(title, path):
    # The framework comes last. The other checkouts are inside its folder.
    repo, base = next(item for item in repositories.items() if path.is_relative_to(item[1]))
    sources[title] = f"{GITHUB}{repo}/blob/{revisions[repo]}/{path.relative_to(base)}"
    return title


def add(kind, name, version, scope, role, license=None, git=None, upstream=None):
    key = (kind, name, version, git)
    if key not in records:
        records[key] = dict(kind=kind, name=name, version=version, uses={})
    row = records[key]
    # A package can be explicitly requested by one build and indirect in another.
    if role != "Indirect" or scope not in row["uses"]:
        row["uses"][scope] = role
    for field, value in (("license", license), ("git", git), ("upstream", upstream)):
        if value:
            row[field] = value
    return key


def cargo(title, path):
    scope = source(title, path / "Cargo.lock")
    meta = json.loads(subprocess.check_output([
        "cargo", "metadata", "--format-version", "1", "--all-features", "--locked", "--offline"
    ], cwd=path))
    locked = tomllib.loads((path / "Cargo.lock").read_text())["package"]
    if sorted((p["name"], p["version"]) for p in locked) != sorted(
            (p["name"], p["version"]) for p in meta["packages"]):
        raise ValueError(f"Cargo metadata differs from the lockfile for {title}")
    local = {p["id"]: p["name"] for p in meta["packages"] if not p["source"]}
    direct = defaultdict(set)
    for node in meta["resolve"]["nodes"]:
        if node["id"] in local:
            for dep in node["deps"]:
                direct[dep["pkg"]].add(local[node["id"]])
    for p in meta["packages"]:
        if not p["source"]:
            continue
        git = None
        if p["source"].startswith("git+"):
            url, rev = p["source"][4:].split("#")
            git = url.split("?")[0] + "/tree/" + rev
        users = direct[p["id"]]
        key = add("Rust", p["name"], p["version"], scope, "Direct" if users else "Indirect",
                  p["license"], git, p["repository"] if git else None)
        consumers[key].update(users)


cargo("Framework", ROOT)
cargo("Tauri client", ROOT / "crates/moqui-client-tauri")
cargo("Android", ROOT / "crates/moqui-mobile")
cargo("GPL helper", HELPER)
for key, names in consumers.items():
    if names:
        records[key]["usedBy"] = sorted(names)

# The desktop node links a generated app and has no checked-in Cargo.lock.
desktop = ROOT / "crates/moqui-desktop/Cargo.toml"
scope = source("Desktop", desktop)
manifest = tomllib.loads(desktop.read_text())
for table in [manifest, *manifest.get("target", {}).values()]:
    for section in ("dependencies", "build-dependencies", "dev-dependencies"):
        for name, dep in table.get(section, {}).items():
            spec = {"version": dep} if isinstance(dep, str) else dep
            if "path" not in spec:
                add("Rust", spec.get("package", name), spec["version"], scope, "Requirement")

for title, folder in (("Web build", WEB / "build/libs"), ("Whiteboard", WEB / "build/whiteboard"),
                      ("THREE web build", THREE / "build/three"), ("THREE model build", THREE / "build/kits")):
    lock = folder / "package-lock.json"
    scope = source(title, lock)
    packages = json.loads(lock.read_text())["packages"]
    direct = {f"node_modules/{name}" for group in ("dependencies", "devDependencies", "optionalDependencies")
              for name in packages[""].get(group, {})}
    for path, item in packages.items():
        if path:
            name = item.get("name") or path.split("node_modules/")[-1]
            add("npm", name, item["version"], scope, "Direct" if path in direct else "Indirect", item.get("license"))

for title, folder in (("Browser files", LIBS), ("THREE browser files", THREE / "screen/threestatic/libs")):
    manifest = folder / "MANIFEST.json"
    scope = source(title, manifest)
    for item in json.loads(manifest.read_text())["libraries"]:
        if item["id"] != "license-texts":
            name = item["npm"].removesuffix("@" + item["version"])
            add("Bundle", name, item["version"], scope, "Browser file", item["license"])

env = tomllib.loads((ROOT / ".cargo/config.toml").read_text())["env"]
scope = source("Server programs", ROOT / "docs/Build-Test.md")
add("Program", "PostgreSQL", env["POSTGRESQL_VERSION"]["value"].lstrip("="), scope, "Embedded")
add("Program", "pgvector", env["PGVECTOR_VERSION"]["value"], scope, "Embedded")
add("Program", "OpenSearch", env["MOQUI_OPENSEARCH_VERSION"]["value"], scope, "Optional")
add("Program", "MySQL", "External", scope, "Optional")
add("Program", "Chromium", "Build specific", scope, "PDF output")
ffmpeg = HELPER / "scripts/build-ffmpeg.sh"
add("Program", "FFmpeg", re.search(r"^FFMPEG_VERSION=([\d.]+)", ffmpeg.read_text(), re.M)[1],
    source("Media build", ffmpeg), "Media")
kits = THREE / "build/kits/sources.json"
scope = source("THREE model packs", kits)
for item in json.loads(kits.read_text())["sources"]:
    add("Artwork", item["title"], item["version"], scope, "3D model", item["license"]["id"], upstream=item["page"])


class Credits(HTMLParser):
    """Use the site's existing hand-written credits as the editorial layer."""
    def __init__(self):
        super().__init__()
        self.items = []
        self.group = ""
        self.item = None
        self.heading = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "h3":
            self.group, self.heading = "", True
        if tag == "a" and "data-note" in a:
            self.item = dict(name="", group=self.group, url=a["href"], note=a["data-note"])
            self.item["terms"] = a["data-license"]
            for attr, field in (("data-terms-url", "termsUrl"), ("data-fork", "fork"),
                                ("data-driver", "driver"), ("data-crate", "crate")):
                if attr in a:
                    self.item[field] = a[attr]
        if tag == "img" and self.item:
            self.item["logo"] = a["src"]
            if "on-paper" in a.get("class", ""):
                self.item["paper"] = True

    def handle_data(self, text):
        if self.heading:
            self.group += text
        if self.item:
            self.item["name"] += text.strip()

    def handle_endtag(self, tag):
        if tag == "h3":
            self.heading = False
        if tag == "a" and self.item:
            self.items.append(self.item)
            self.item = None


# Project → related package names. Keep these explicit: e.g. mysql is a driver,
# MySQL is an external program, and a browser bundle can include many licenses.
aliases = {
    "PostgreSQL": "postgresql_embedded postgres-types postgres-protocol", "MySQL": "mysql",
    "SQLite": "rusqlite libsqlite3-sys", "Tabulator": "tabulator-tables",
    "SortableJS": "sortablejs", "Atkinson Hyperlegible": "@fontsource-variable/atkinson-hyperlegible-*",
    "Vue": "@vue/*", "Floating UI": "@floating-ui/*", "Font Awesome": "font-awesome", "Tom Select": "tom-select",
    "PDF.js": "pdfjs-dist", "Excalidraw": "@excalidraw/*",
    "Tiptap": "@tiptap/*", "ProseMirror": "prosemirror-*", "Drauu": "@drauu/core",
    "Perfect Freehand": "perfect-freehand", "CodeMirror": "@codemirror/* codemirror",
    "xterm.js": "@xterm/*", "Oxc": "oxc_*", "OpenLayers": "ol", "Protomaps": "@protomaps/*",
    "Proj4js": "proj4", "GeoTIFF.js": "geotiff", "Candle": "candle-*", "IronCalc": "ironcalc_base",
    "xmpp-rs": "jid", "Three.js": "three", "KayKit": "kaykit*", "Natural Earth": "world-atlas", "Tauri": "tauri-*",
    "Matrix Rust SDK": "@matrix-org/*", "Material Symbols": "@material-symbols/* material-icons",
    "Noto Sans": "@fontsource-variable/noto-sans* @fontsource/noto-sans*",
    "Gitoxide": "gix-*", "OpenTelemetry": "opentelemetry-* opentelemetry_sdk",
}
credits = Credits()
credits.feed((HERE.parent / "index.html").read_text())
if len({item["name"] for item in credits.items}) != len(credits.items):
    raise ValueError("A project is credited twice")
packages = sorted(records.values(), key=lambda row: (row["name"].lower(), row["kind"], row["version"]))
for project in credits.items:
    name = project["name"]
    default = project.get("crate", name.lower())
    patterns = [default, *aliases.get(name, "").split()]
    for record in packages:
        package = record["name"].lower()
        if any(package.startswith(x[:-1]) if x.endswith("*") else package == x for x in patterns):
            record["project"] = name
    if name != "Rust" and not any(r.get("project") == name for r in packages):
        raise ValueError(f"Check project mapping: {name}")

data = dict(revisions=revisions, sources=sources, projects=credits.items, packages=packages)
(HERE / "inventory.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
print(f"{len(credits.items)} featured projects, {len(packages)} package records")
