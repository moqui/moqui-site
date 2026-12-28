"""Refresh the framework manuals or the Android guides in Docs search."""
import argparse
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
APPS = ('mr-code', 'mr-finance', 'mr-phone', 'mr-map', 'mr-keyboard')
parser = argparse.ArgumentParser(description=__doc__)
sources = parser.add_mutually_exclusive_group()
sources.add_argument('framework', nargs='?', type=Path, help='MR Moqui checkout')
sources.add_argument('--apps', type=Path, help='refresh only Android guides from sibling app checkouts')
args = parser.parse_args()
catalog = []


def headings(file):
    """Read Markdown ATX headings outside fences, including repeated GitHub anchors."""
    seen = set()
    fence = ''
    for line in file.read_text(encoding='utf-8').splitlines():
        if fence:
            if re.fullmatch(fence + fence[0] + '*', line.strip()):
                fence = ''
            continue
        marker = re.match(r'^ {0,3}(`{3,}|~{3,})', line)
        if marker:
            fence = marker[1]
            continue
        heading = re.match(r'^#{1,6}\s+(.+)', line)
        if not heading:
            continue
        title = re.sub(r'\[([^]]+)\]\([^)]+\)', r'\1', heading[1].strip()).replace('`', '').replace('**', '')
        slug = re.sub(r'[^\w -]', '', title.lower()).replace(' ', '-')
        anchor = slug
        n = 0
        while anchor in seen:
            n += 1
            anchor = f'{slug}-{n}'
        seen.add(anchor)
        yield title, anchor


def index(repo, directory, files):
    for file in files:
        entries = headings(file)
        title, _ = next(entries)
        path = file.relative_to(directory).as_posix()
        if path == 'docs/README.md' and repo == 'mr-moqui':
            title = 'MR Moqui documentation index'
        catalog.append(dict(repo=repo, path=path, title=title, sections=list(entries)))


def manuals(folder):
    if not (folder / 'docs/README.md').is_file():
        raise FileNotFoundError(f'Missing documentation in {folder}')
    return [folder / 'README.md', *sorted((folder / 'docs').rglob('*.md'))]


previous = json.loads((HERE / 'catalog.json').read_text(encoding='utf-8'))
if args.apps:
    catalog.extend(doc for doc in previous if doc['repo'] not in APPS)
    for repo in APPS:
        folder = args.apps / repo
        index(repo, folder, [folder / 'docs/Android.md'])
else:
    ROOT = args.framework or HERE.parents[1] / 'mr-moqui'
    ADDONS = ROOT / 'runtime/components/addon'
    index('mr-moqui', ROOT, manuals(ROOT))
    index('mr-moqui', ROOT, sorted((ROOT / 'runtime/components/base/basic-comms/docs').rglob('*.md')))
    index('mr-moqui', ROOT, [ROOT / 'runtime/components/dev/dev-aide/book/README.md'])
    for repo in ('mr-boss', 'mr-mantle', 'mr-marble', 'mr-pass', 'mr-l10n'):
        index(repo, ADDONS / repo, manuals(ADDONS / repo))
    # These two have no docs/README.md yet.
    index('mr-three', ADDONS / 'mr-three', [ADDONS / 'mr-three' / name for name in ('README.md', 'docs/Viewers.md', 'docs/Village.md')])
    index('mr-home', ADDONS / 'mr-home', [ADDONS / 'mr-home/README.md'])
    catalog.extend(doc for doc in previous if doc['repo'] in APPS)

(HERE / 'catalog.json').write_text('[\n' + ',\n'.join(
    json.dumps(doc, ensure_ascii=False, separators=(',', ':')) for doc in catalog
) + '\n]\n', encoding='utf-8')
print(f'{len(catalog)} documents, {sum(len(doc["sections"]) for doc in catalog)} sections')
