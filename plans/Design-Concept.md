# MR Moqui website design concept

Working direction for moqui.org and the default IronStone PASS Shop experience. See
[Site layout](Site-Layout.md) for navigation, homepage sequence, release states and the Moqui Java move.

## The idea

**Show how much of an organization fits into how little software.** A visitor should remember the
whole office and the one cord that runs it. Start with recognizable work. Let people discover what
they could run themselves by following that work through the system.

Our first audience is the person at a small or midsize business who wears several hats, sometimes
including IT. A developer should be able to follow any interesting detail down to the implementation.
Leave the door open for adventurous households. Mail, calendars, calls, files and other existing
capabilities already give them a reason to look.

## The office of the future, as imagined in the 1970s

Imagine a business equipment exhibition where the engineers were given the special effects budget
of a Saturday morning television show. The setting is an ordinary office with a sales desk, accounting,
a stockroom and a shipping dock. The equipment is spectacularly overqualified.

Borrow the confidence and explanatory drawings of IBM and UNIVAC sales literature, the optimism
and improbable instrumentation of early Star Trek, and the deadpan delivery, contraptions and
physical comedy of vintage Batman television and cartoons. Keep the characters, gadgets, symbols
and surroundings original. The people in this office take their jobs very seriously.

### The opening illustration

Draw a wide SVG cutaway of the office. A wall of cabinets carries labels a visitor can understand
at a glance. A reel turns by Sales, a pneumatic tube bends toward Shipping, and Accounting has a
line printer with a truly inadvisable paper supply. A few illuminated routes make the relationships
legible even in the still drawing.

1. Give the cabinets scale with people, desks and a rolling ladder. Let the eye travel across them
   to a conspicuously large connector at the foot of the installation.
2. Draw **one continuous cord** from that connector to the **bottom center of a tiny modern phone**
   sitting on a desk. Leave clear paper around the cord. All other diagram lines end inside the
   installation. A finger should be able to trace the joke.
3. Draw the phone face up, with a recognizable rounded silhouette, narrow bezel, speaker and camera
   cutouts, and a separate clipped display area. The display shows the Moqui emblem and a small
   activity indicator. A pulse starts here and travels up the cord. The entire office springs to life.
4. Give the phone a modest drafting callout, *Central computing facility. Actual size varies.*
   Selecting it opens the package measurements. On narrow screens recompose the drawing vertically
   with the phone below the machinery. Keep the connection visible at every width.

The phone is a visual joke about scale. Describe supported server platforms and the Android client
accurately in the download material. Save the phone-as-server demonstration for the day someone
actually runs it.

### Visual vocabulary

| Element | Direction |
| --- | --- |
| Identity | Keep the angular Moqui emblem recognizable. Pair it with a bold MR Moqui wordmark fit for a cabinet nameplate. |
| Paper and ink | Warm ivory stock, very dark blue-black ink, industrial teal and blue. Use rust orange for primary actions and mustard for highlights. Reserve clear space around type. |
| Type | A confident, wide display face for headlines, highly legible sans serif for reading, and tabular or monospaced type for part numbers, measurements and figure captions. |
| Drawing | Consistent dark outlines, limited flat colors, occasional offset print or halftone shadows. Use numbered leaders and sectional views where they explain a relationship. |
| Screen evidence | Pair the drawing with crisp captures of real MR screens at readable scale. Show the relevant region first and offer the full screen. Keep the application colors intact. |
| Page rhythm | Alternate full-width illustrated spreads with quieter reading sections. Documentation prioritizes search, navigation, tables and code. Keep its family resemblance through type, color and small details. |

### Motion and comic timing

Use a short cause and effect. Press **Print** on an example invoice, watch the printer engage, then
see a concertina of paper unfold over MR Marble's shoes. He is already reading the terminal.
For the warehouse, a spring-loaded arm can deliver a surprisingly small box with a single *KA-CHUNK*.
Save the big visual punch lines for deliberate interactions. Leave enough stillness to read.

Use a common SVG drawing style and reusable parts for the hero, department details and system diagram.
Make the diagrams work as still illustrations with ordinary text and links. Give each meaningful
control a keyboard and touch equivalent, visible focus and a descriptive name. Respect reduced motion,
let people pause repeating motion and avoid flashing or automatic sound. Keep the important text in
HTML, including the labels for release status.

## The cast and the voice

The product names are the setup. Give each character a job, a silhouette and an occasional line.
Use ordinary business language for navigation, prices, installation, permissions and warnings.

| Character | Job and running joke |
| --- | --- |
| MR BOSS | General manager of the Business OS Suite. Sixteen departments' worth of telephones on one desk. |
| MR Moqui | Switchboard engineer connecting people, spreadsheets and software. “Bob’s on line two. And in cell B4.” |
| MR PASS | Public representative of the Public Application Software Suite. The same impeccable service at the shop counter, forum and supplier window. |
| MR Marble | Veteran ERP operator. “I was finished while you were looking for the mouse.” Show him at a terminal beside a colleague using BOSS on the same record. |
| Mantle | Draw the shared business data and services as the physical foundation beneath the office. An inspection hatch reveals what the applications share. |
| MR L10N | Mr Lion changes the signs, forms and labels. Show the same sample in selected global languages as packs become available. Spanish and Simplified Chinese are the first technical examples. More locales are planned before 0.1.0, including for users in Europe, the Middle East and India. |

Use *Modern Rust Multi-Organizational Query-User Interface* once, as a knowingly retrospective
expansion of MR Moqui. The small print can read *Everything between the query and the user.*
Leave Mantle and Marble alone. Save the disappointed wizard assigned to RPG report generation
for a technical page.

Draw the history as a service record starting in 2001 with The Open for Business Project
at ofbiz.org, now Apache OFBiz. Carry the record through Moqui Java and MR Moqui. Give the
“25,000 mistakes” estimate a suitably official rubber stamp.

**HOME and THREE each get a prominent “Coming soon” emblem.** Draw two plans pinned to a drafting
board. At the first release each gets a name, one line of intent and a link to the available plan
files. Keep both out of working department tours, package feature totals and demo invitations.

## The other half of the exhibition is a shop

The default PASS Shop deserves the same design effort as the project homepage. Visitors should
recognize the office next door and be able to buy something in the demo without knowing what
framework runs it. Treat **Ziziwork Retail** as a period mail-order equipment catalog brought to
life. The website shows the machinery. The shop sells the gadgets.

### An example spread

Give a featured desk gadget a handsome three-quarter product illustration, a model number, a
straight-faced benefit and an exploded view. A *Pneumatic Interoffice Memo Express* could come
with an optional return tube. Carry the gag into a related consumable, a spare part and an ordinary
office item for scale. These are proposed demo products. Keep compatibility with the existing demo
records and scenarios when choosing the final assortment.

- **Storefront and categories** should look stocked. Compose a hero offer, distinct departments,
  consistent thumbnail art and enough products to exercise browsing, search and filtering.
- **Product pages** give price, availability, options, quantity and purchase controls first-class
  space. Put the jokes in copy and illustrations. Show a selected variant in the cart.
- **Cart through order history** keeps the identity with restrained typography and color. Keep
  totals, delivery choices, validation, payment state and confirmation unambiguous. Use demo data
  and a test payment path for the public demonstration.
- **Return trip** lets the curious see the corresponding staff workflow on moqui.org. Use a
  clearly labeled demo link outside the transaction. Keep all project promotion removable.

The starter should be useful to a real merchant. Put the typography, palette, layout, product
presentation and accessible controls in the configurable default theme. Keep Ziziwork's characters,
catalog copy, products and campaign artwork in the demo content and settings. A merchant can change
identity without rewriting templates. The [Shop delivery notes](Site-Layout.md#the-shop-demo)
cover where these pieces live.

## How to judge the design

In a first review, show the homepage and Shop side by side at desktop and phone widths. Can someone
identify what MR Moqui does, follow the cord, find a real screen, name a project that helped make it
possible, and tell what they can try today? Can a shopper find and order an item without learning
our terminology? If a joke gets in the way of either task, move it to the illustration margins.
