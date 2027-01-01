# moqui-site

Static HTML site for [moqui.org](https://www.moqui.org). Replaces the older `moqui-org` Moqui component. Hosted as a GitHub Pages site and (after cutover) fronted by Cloudflare on the apex domain.

No build step. The MR Moqui homepage lives at the root. Each section has its own index.html.
The Moqui Java site lives under /java/ and uses its own theme, navigation and cdnjs libraries.

## Working on the MR site

- `assets/site.js` provides shared navigation and footer, `assets/site.css` the typography and layout.
  The filing cabinet on `404.html` links to both editions. The Java viewer lives in a template
  on that page so only wiki requests load its scripts and styles. When updating the viewer’s
  CDN pins, keep the template and `java/docs/index.html` in sync.
- The project links in `index.html` work without scripts. `assets/home.js` adds filtering,
  project details, screenshot selection and an order walkthrough. Set `data-license` on every
  project. Use the upstream URL as the link, `data-fork` for the Moqui fork and `data-crate`
  for Rust names that differ from the label. Run `python3 open-source/inventory.py ../mr-moqui`
  to update the Open Source index after editing the credits or changing the dependency snapshot. Change the number
  of projects in the homepage text when you add or remove one.
- **Languages.** English stays in the HTML and is the key of each translation. `assets/l10n.js` picks the language from
  `?lang=`, then the visitor’s last choice, then the browser, and loads `assets/l10n/{es,zh}/*.js`. A message without a
  translation shows as English. A sentence with links in it is one message with tags, `See <a>the guide</a>.`, and a
  second link is `<a2>`. Scripts pass their text through `t()` and `tn()`. Mark names with `translate="no"`.
  Run `python3 assets/l10n/check.py` after changing any text, and `--missing es` for what to translate. Text that is the
  same in both languages goes in `unchanged.txt`. Follow the voice and terms of mr-l10n’s `docs/Voice.md`.
  To add a language, add it in `assets/l10n.js` and `check.py`, give it a folder, and add its `hreflang` link to each page.
- `assets/screens/` contains real MR Moqui screens. The office tour uses a disposable demo
  with the Mantle order-to-cash fixtures. Capture MR Moqui in Lab dark, BOSS in Warm light
  and Marble in Green Screen (Phosphor dark). The CalcGrid example uses a sample dispatch
  workbook with Bob in B4. For `assist-call.png`, open John Doe’s Commons task
  `BOSS_DEMO_TODAY_CALL` at 1152 × 648 with a 566 px Assist drawer. For the phone preview
  `assist-drawer.png`, use 1024 × 720 with a 468 px drawer. The drawer uses a scripted
  conversation snapshot in the real client. Pip proposes adding order 55401 to
  the title and a note to check the ship date. Leave the proposal pending.
  For MR THREE, use the demo data in the default light theme at 1440 × 810. Save the town, barn and map as WebP.
  For MR HOME, make the invented Rivera household through the Household screens and capture Ana’s view in Warm
  light at 1152 × 648, and Lucia’s invitation at 390 × 844. Never show a link or code that still works.
  Keep order and invoice 55401 and stock record 55400 consistent
  across the two ERP views. Capture PASS at 1280 × 800 with the Biziwork Shop in light mode
  and Smithy in dark mode. Use the Office supplies category and the stocked Pneumatic Memo
  Express (MX76). The tour’s sample Git repository is `biziwork/memo-express`, with a shipping
  notice change on the `shipping-notice` branch and Bob’s inline review on `src/notice.js`.
  The office, warehouse and character illustrations are generated originals, encoded as WebP.
  The bundled fonts have notices in `assets/fonts/`.
- The comic uses a separate staged Shop order in `assets/screens/order/`. Use disposable
  test data, the test payment gateway and captured mail. The example combines the Shop checkout
  fixtures with BOSS’s `CustomerServiceOrderChangesWalk`. Bob Acme orders two AF11 filters.
  Capture Shop, Sales, the short pick and the proposal before substituting a Deluxe for one
  filter. Record consent, approve and apply, pack both items, ship and capture the change,
  shipment, Marble order and both sides of the invoice. Check IDs and amounts against the
  captions, alt text and Mantle diagram. The site never contacts the demo server.
  `assets/reader.js` and `assets/reader.css` support both the comic and the Applications tour.
- **The customization example.** `moq-before.webp` and `moq-after.webp` are BOSS’s Sales › Accounts on demo data, without
  and with the `biziwork` component of mr-moqui’s [Moq your apps](https://github.com/moqui/mr-moqui/blob/master/docs/dev/Customizing.md),
  at 1080 × 640 and twice the pixels, both cropped to the same 1254 × 474 at 162, 400. Change the page and the guide together.
- **The ō of “mōq”.** The site’s text writes the word with it, and `./moq`, as typed, without. None of the fonts has the
  letter, so their copies in `assets/fonts/` have it added: each font’s own o under its own macron. After replacing one,
  run `python3 assets/fonts/macron.py` (fontTools and brotli). The fonts are under the OFL, with no reserved font name.
- **Builds by others.** `/distributions/` takes rows by pull request. Check that the name and the app id are the maker’s
  own, and nothing else: the page says we check nothing.
- The cords in the switchboard are an inline SVG in `index.html`. `assets/home.js` sets a class on each color as its
  switch turns, and the style sheet moves the cords.
- **Links to the live demo.** `demo.moqui.org`, `demo-shop.moqui.org` and `demo-community.moqui.org` run MR Moqui
  and reset each night, so a link may name only a record of the demo data (`BOSS_WH_SO_SHIP`), never one made there.
  Each **See it live** link on the
  Applications page goes under its picture. After changing one, change `check.py` in mr-moqui's
  `runtime/conf/demo-server/` too, which checks every screen linked here. The Moqui Java guides link it as the MR Moqui
  demo, for the Marble ERP and Tools screens the two have in common; there is no Java demo.
- Refresh `xsd/mr-*.xsd` from the framework's `runtime/components/base/framework/xsd/`.
  Leave Java schemas in place. Update the binary figures on the homepage and /get/ together
  when the corresponding build measurements change. The download sizes on /get/ come from
  `./moq release-archives` in mr-moqui (add `--untagged` for a test build).
- Refresh Docs search with `python3 docs/catalog.py ../mr-moqui` after changes to the manuals.
  The script indexes Markdown titles and headings from the framework, Basic Comms, the HEMP
  introduction and the BOSS, Mantle, Marble, PASS, HOME, THREE and L10n checkouts under `runtime/components/addon/`.
  Refresh phone guides separately with `python3 docs/catalog.py --apps ..`. Pass the folder containing
  mr-code, mr-finance, mr-phone, mr-map and mr-keyboard. Only docs/Android.md from each
  checkout enters search. Each command preserves the other group of entries.
  Review `docs/catalog.json` alongside the curated links in `docs/index.html`. Guides open on
  GitHub’s master branches. The search runs locally in the browser and excludes design plans.

## Local preview

From the repository root (root-absolute URLs need a server, not `file://`):

```bash
python3 serve.py
```

Then open http://127.0.0.1:8080/ . Try `/lost/memos/404` for a missing page (HTTP 404) and
`/docs/framework/Quick+Tutorial` for a Java bookmark. Both exercise `404.html`. The preview
returns HTTP 200 for wiki bookmarks to match the planned edge rewrite.

Plain `python3 -m http.server` also works for real files, but `/docs/{space}/{page}` will not.

## Java site and shared files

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

Before switching the live domain, recheck preview status, measured sizes and dates against the
release test, refresh the schemas and both indexes, and test old bookmarks through the edge.
The editable Biziwork demo menu points back to `https://moqui.org/#order` after cutover.

## Moqui Java scope

- Full-text search (was Elasticsearch on the old site)
- HiveMind / issue tracking / login hosted on moqui.org (use GitHub and the Forum; demos remain on demo.moqui.org)

Directory listings (add-ons, service providers) are updated by pull request to this repository.
