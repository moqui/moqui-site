# MR Moqui site layout

Working plan for the first MR Moqui site at moqui.org. The [design concept](Design-Concept.md)
sets the art direction, voice, cast and relationship to the PASS Shop. Paths below are proposed
public URLs. The current site is static HTML on GitHub Pages with a documentation viewer.
Keep static delivery, ordinary links and locally served assets for the new pages. Generate
inventories and release facts ahead of publication.

## Navigation

The MR Moqui wordmark goes home. Reserve the main bar for six destinations. Keep **Get MR Moqui**
visually distinct. Put **Moqui Java**, **Forum** and **Source** in a compact utility row and keep
them easy to find on mobile. Show the current edition clearly on both sites.

| Section | Landing page and routes into the material |
| --- | --- |
| [Home](#homepage) · `/` | The whole office, its remarkably small package, the open source projects behind it and one order through the system. |
| Applications · `/applications/` | Start by job. Link to BOSS and its 16 apps, PASS and its public services, Marble ERP, language packs and the Shop demo. Include a short “Coming soon” area for HOME and THREE. |
| Technology · `/technology/` | System diagram, framework, Mantle, Rust and JavaScript, screens and clients, development tools, AI and approvals, security, deployment and integrations. |
| Open Source · `/open-source/` | Explore projects by capability, package and role. Show upstream links, license notices, ports, forks, contributions and the complete inventory for a selected release. |
| Documentation · `/docs/` | Start locally, use the apps, develop, operate, migrate from Java, browse references and search. Link each guide to its source and distinguish user guides from design history. |
| Project · `/project/` | History from OFBiz, philosophy, people, community, services, contribution process, release status, roadmap, plans and security reporting. |
| Get MR Moqui · `/get/` | Current status, quick start, packages by platform, release notes, source archives, checksums, requirements and optional services. |

The footer repeats the edition switch, Java migration guide, forum, repositories, contribution
and support links, license, third-party credits and security contact. Identify which edition a
provider, add-on, demo or download supports before listing it on the MR site.

## Homepage

The first screen answers **what can I do with this?** and **how small is the download?**
The rest of the page demonstrates how much of the work can stay together on a system the visitor
controls. Offer direct links to the tours, documentation and downloads for returning visitors.

### 1. The entire office, in one picture

> # MR Moqui
> **Run the shop, the office and the software department.**
>
> Orders, inventory, accounting, mail, meetings, documents, code and more.
> Open source business applications built on Rust and JavaScript.
>
> *For small and midsize businesses and adventurous households.*

Pair the headline with the illustrated office. Give the phone and its single cord a clear sightline
to a small printed specification plate with the **download size** in large type and the **executable**
and **runtime JavaScript** sizes beneath it. Selecting the phone or the plate reveals the package,
platform and [measurement details](#package-measurements). Until measurements exist, use the phone
and a link to the package contents.

**Explore the office** jumps to the department tour. **Get MR Moqui** opens the appropriate
release state. Give **Visit the demo shop** a visible place here as soon as the demo is available.
Let the opening of the thank-you spread peek into view on larger screens.

### 2. WOW! Thank you, open source!

Give all **100 featured projects** space on the homepage in a typeset illustrated parts inventory.
Group them by what they help people do. Show the names directly, with selected logos and a few
larger drawings. Let the list wrap into compact columns on a phone. Include a jump to the office
tour so reading the entire list is optional.

Selecting a project opens a short explanation with a real example, upstream link, license and
any Moqui fork or port. Selecting a capability highlights the projects behind it. For example,
follow a CalcGrid formula to IronCalc, an invoice PDF to Chromium, a whiteboard to Excalidraw
or a Dev AIDE editor to CodeMirror. Each example links back to the relevant application or guide.

Curate the hundred for useful stories across the stack, including the less visible Rust crates.
Group related packages under their upstream project while retaining the individual package records.
Build the full index from Cargo manifests and locks, browser library inputs and notices, and a
reviewed list of bundled programs and optional integrations. Distinguish embedded PostgreSQL,
external MySQL and optional OpenSearch. Include all direct Rust and JavaScript dependencies in
the full index. Record the release used for each inventory.

### 3. The ultimate pick-me feature set

Zoom into the floor plan. Each department has a plain-language label, a short task, a real screen
and a link to a deeper tour. Keep the same choices available as a text list.

| Department | Example to show | Destination |
| --- | --- | --- |
| Run the business | Quote, reserve stock, manufacture, ship and invoice | BOSS, Marble, Mantle |
| Run the office | Work together on a database-backed sheet, share files and schedule work | Commons, CalcGrid, knowledge and vaults |
| Talk to people | Move from a record's conversation to chat, mail or a call | Comms, voice and messaging connections |
| Open the doors | Shop, accept a quote, pay an invoice or open a case | PASS Shop and portals, Forum |
| Build software | Edit together, review a change and run a pipeline | Dev AIDE, Projects, Smithy and Git hosting |
| Get assistance | Review a proposed change in the Assist drawer before approving it | Assist, permissions, models and integrations |

Introduce MR BOSS and MR PASS at the staff and customer entrances. MR Moqui connects calls,
spreadsheets and software development. MR Marble offers the keyboard route to the same records.
Choosing a guide filters the tour options. **All** restores the full list and keeps the current
screen in view. Open a hatch to see Mantle. Mr Lion demonstrates localization with a
sample label. Use the characters as guides throughout the page.

On a small drafting board beside the tour, give **each** proposal a large, legible **Coming soon**
stamp and a plans link. These are the full first-release descriptions.

- **IronStone HOME — Coming soon.** Household applications built around everyday life at home.
- **IronStone THREE — Coming soon.** A 3D way to explore business applications.

Both ship as plan files only. Link to the files once available. Repeat this treatment wherever
either appears, including a release contents list.

### 4. Follow an order through Ziziwork Industries

Begin at the Shop counter. Offer two paths here, a visit to the actual demo and a self-contained
illustrated walkthrough with captured screens. The walkthrough should work even when the demo is down.

1. A customer places an order in PASS Shop. Show what the customer sees and the staff's view
   in BOSS. Carry the same order identifier through the story.
2. The warehouse comes up short on an air filter. Customer Service gets consent for a substitute,
   a manager approves it and the order desk applies the change.
3. Pick the replacement, pack and ship. Follow the invoice into Accounting and back to the
   customer's portal. Open the same order in Marble along the way.

The middle act comes from the BOSS `CustomerServiceOrderChangesWalk` scenario. Verify the full
path with a staged demo order before capturing it. Keep the example independent of live visitor
orders. The Shop catalog can include the air filter as a replacement part for an absurd machine.

Below the comic strip, let readers expand any combination of three perspectives on the selected
step. **Business** starts open and shows people and tasks. **Software** shows application screens,
shared Mantle records and services. **Machinery** shows the runtime, database and rendering path,
with links to open source credits. Keep the same sections open as readers select a panel or use
the previous and next controls.

### 5. De-Everything. Cut all the cords.

Follow the order's conversation, attachments, appointment and invoice back to their shared records.
Let visitors trace where files, calendars, communication, code hosting and AI can run. Show which
services need an outside connection, such as a telephone carrier, and where people can choose
local or hosted options. Leave the phone's one cord in the picture.

Link to a first-person account of the tools the author has actually replaced. Include concrete
examples, tradeoffs and remaining dependencies. Keep the comparison current as the project evolves.

### 6. Under the hood

Use the same drawing conventions for a compact cutaway. Show an XML screen definition rendering
in a browser and a terminal, a JavaScript service running on the Rust framework, and a shared
record in PostgreSQL. Let a developer follow the code into a guide, a test and the original design.
Link to the full architecture, deployment choices and the Java migration guide.

### 7. Approximately 25,000 mistakes later

Start the timeline in **2001** with **The Open for Business Project** at **ofbiz.org**, now
**Apache OFBiz**. Trace what was learned building open source ERP and eCommerce software into
Moqui Java, then into the Rust rebuild and new applications. Show a specific idea carried forward
at each turn, such as the relational data model, services and reusable application definitions.

Set the joke as an equipment service record, *25 years × approximately 1,000 mistakes per year*.
Date that calculation to 2026. Tell the AI-assisted development story in the author's voice,
checking the timeline and costs before publication. Link to the preserved Java site, project
history, design archive and source.

### 8. Take one home

End with the featured package, its measured size and contents, supported platforms and the next
step. Offer source and documentation alongside it. Repeat the Shop invitation when available.

- **Before 0.1.0** lead with local evaluation from source on a development machine, demo data only,
  no real credentials or public exposure. Use screenshots and the illustrated Shop walkthrough.
- **At release** use verified release artifacts and their actual status. Enable live demo links
  when the corresponding MR services are ready. Keep the existing Java demos clearly labeled.

## Package measurements

Use the same versioned facts on the homepage, technical pages and downloads. Select a representative
build that includes the applications being advertised. Show its version, OS, architecture, build
options and components. Link directly to the corresponding artifact. Avoid comparing a minimal
build's size with the largest package's functionality.

| Display | Measure |
| --- | --- |
| Download | Actual compressed archive bytes as delivered. Identify any separate required downloads. |
| Executable | Unpacked `moqui` file from that archive. Say what is embedded and list companion executables separately. |
| Runtime JavaScript | Shipped application and framework JavaScript, split between server and browser where possible. Break out third-party browser libraries. Document treatment of inline scripts and bundles. |
| Source | Actual compressed source archive and a description of included repositories, history, plans and documentation. |

Measure from the release inputs and finished files, exclude development-only inputs from runtime
counts and report consistent units. Explain any overlap from embedding. Keep installed footprint,
network transfer for a page, optional models and first-run downloads distinct. Omit unknown numbers.

## The Shop demo

Deliver the [catalog concept](Design-Concept.md#the-other-half-of-the-exhibition-is-a-shop) in the
default Shop and demo site. Coordinate these repositories under `mr-moqui/runtime/components/addon/`.

| Area | Planned work |
| --- | --- |
| `mr-pass/theme/starter/` | Adapt IronStone Starter's layout, styles, assets, settings, sections and templates. Keep required Shop controls, localization and the existing HTML-first rendering model. |
| `mr-boss` Commerce | Configure Ziziwork Retail's default site, brand, menu, featured products, art and catalog data. The demo setup in `service/ironstone/commerce/Demo.js` creates a theme draft for `POPC_DEFAULT` and a preview host for `ZIZI_SHOP`. |
| `mr-mantle` theme services | Use the existing validation and publication flow to bind the demo release to the Shop mount. A draft alone leaves visitors on the PASS shell. Preserve merchant edits and published releases on subsequent demo loads. |
| `moqui-site` | Provide the Shop entry points, illustrated order story, fallback captures and a way back from the demo. Keep the static site usable independently. |

Review a fresh demo at `shop.zizi.localhost` on desktop and mobile. Walk the storefront, categories,
search, product, variant, cart, test checkout, confirmation, account and order detail. Check empty
results, unavailable stock, form errors, ordinary pages and the 404. Verify an edited theme still
previews, publishes and restores, and that the default demo works without manual theme setup.

### Next up for MR PASS

Build the shared PASS theme in Shop first, then carry its typography, colors, navigation and
controls through Smithy, Forum, the portals and the other PASS apps. Keep the catalog artwork
in Shop and give each app room for its own work, especially code and diffs in Smithy.

The current Shop and Smithy screenshots are placeholders. Once the theme is in place, capture
a stocked product page and an active repository with a meaningful change to review. Refresh
the homepage tour, Applications page and related open source examples together. Give the PASS
screens a consistent look that is distinct from the MR Moqui, BOSS and Marble tours.

## Moqui Java and existing links

Move the existing site's pages, theme, artwork, viewer and supporting materials under `/java/`
with `git mv`. Keep the move easy to review separately from link and routing edits. Leave the domain,
hosting configuration and shared schema endpoint at the root.

- Update root-relative navigation, assets, viewer requests, wiki links and import destinations.
  Retain a visible MR Moqui link on the Java site and link both ways from the migration guide.
- Preserve existing marketing page URLs, Javadoc, tutorial downloads and attachments. Route the
  Java documentation spaces `/docs/moqui`, `/docs/framework`, `/docs/mantle` and `/docs/apps`,
  plus `/m/docs/*` and `/m/alldocs`, to their Java equivalents. Reserve those names when choosing
  MR guide paths. Keep nested paths, encoded titles, queries and anchors working.
- Keep `/xsd/` serving existing Java schemas directly and add the distinct `mr-*.xsd` files there.
  Editors already reference both sets at this location.
- Check the root 404 handler, documentation viewer, local preview server and hosting rewrites
  together. Test representative bookmarked pages and direct file requests before switching the root.
