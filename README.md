# moqui-site

Static HTML site for [moqui.org](https://www.moqui.org). Replaces the older `moqui-org` Moqui component. Hosted as a GitHub Pages site and (after cutover) fronted by Cloudflare on the apex domain.

No build step. The Moqui Java site lives under /java/. Shared header and footer are injected by `/java/js/site.js`. Third-party libraries are loaded from [cdnjs](https://cdnjs.cloudflare.com), not vendored.

## Local preview

From the repository root (root-absolute URLs need a server, not `file://`):

```bash
python3 serve.py
```

Then open http://127.0.0.1:8080/ . `serve.py` mirrors GitHub Pages: missing extensionless paths are served from `404.html`, so `/docs/framework` loads the documentation viewer.

Plain `python3 -m http.server` also works for real files, but `/docs/{space}/{page}` will not.

## Layout

| Path | Role |
|---|---|
| `java/index.html`, `java/framework.html`, `java/mantle.html`, `java/applications.html`, `java/addons.html`, `java/service.html` | Marketing / directory pages |
| `java/css/site.css`, `java/js/site.js` | Theme and shared chrome |
| `java/docs/` | Markdown documentation viewer |
| `java/docs/manifest.json` | Space list and page tree (GitHub Pages cannot list directories) |
| `java/docs/md/{space}/` | Markdown files fetched and rendered in the browser |
| `docs/attachment/{wikiPageId}/` | Wiki images and diagrams (`/docs/attachment/...` URLs) |
| `java/scripts/import_wiki.py` | Re-import from the live HiveMind wiki |
| `javadoc/` | Drop generated Javadoc / Groovydoc here (`index.html` is its entry point) |
| `xsd/` | XML schemas, same `/xsd/...` URLs as the previous site |
| `java/img/` | Logo and related images |
| `CNAME` | `moqui.org` |
| `.nojekyll` | Stop Jekyll from skipping files |

## Documentation viewer

`/java/docs/` is a client-side viewer (marked + DOMPurify + highlight.js). Wiki URLs such as `/docs/framework/Quick+Tutorial` map to `java/docs/md/framework/Quick Tutorial.md`. Nested wiki paths become nested directories (`Data and Resources/The Entity Facade.md` next to `Data and Resources.md`). `[TOC]` / `[TOC levels=2-4]` is expanded in the browser.

The four public spaces (Community, Framework, Mantle, Applications) were imported from the live HiveMind wiki. Three older Framework pages were Confluence wiki markup and converted to Markdown; the rest were already Markdown.

To refresh from moqui.org (read-only exporter account):

```bash
MOQUI_WIKI_USER=exporter MOQUI_WIKI_PASSWORD='...' python3 java/scripts/import_wiki.py
```

The importer reads page lists from `/m/alldocs/{space}`, source from `/apps/hm/EditWikiPage` (the `/qapps` shell has no textarea until JavaScript runs), and attachments from `/docs/attachment/{wikiPageId}/{filename}`. Fetches are cached under `/tmp/moqui-wiki-import`; `--convert-only` rebuilds markdown from that cache.

## CDN pins

Loaded from cdnjs with Subresource Integrity:

- Font Awesome 7.3.1
- marked 18.0.10
- DOMPurify 3.4.14
- highlight.js 11.11.2 (github-dark theme, extra Groovy language)

## GitHub Pages and Cloudflare

Enable Pages from the `master` branch, site root. `CNAME` is already `moqui.org`.

The old marketing URLs have forwarding pages. Keep Javadoc, /docs/attachment/, tutorial.zip and
/xsd/ as direct files at their existing URLs. The root 404.html loads the Java viewer at /java/docs/*
and for the old /docs/{moqui,framework,mantle,apps}/*, /m/docs/* and /m/alldocs routes. For HTTP 200
responses, rewrite those page requests to /java/docs/index.html at the edge, excluding static assets.
The viewer preserves query strings and fragments. Leave the new /docs/ landing page out of that rule.

Do not flip the live domain until this site is reviewed.

## Not in this site

- Full-text search (was Elasticsearch on the old site)
- HiveMind / issue tracking / login hosted on moqui.org (use GitHub and the Forum; demos remain on demo.moqui.org)

Directory listings (add-ons, service providers) are updated by pull request to this repository.
