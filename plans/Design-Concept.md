# MR Moqui website design concept

Working direction for moqui.org and the default IronStone PASS Shop experience. See
[Site layout](Site-Layout.md) for navigation, homepage sequence, release states and the Moqui Java move.

## The idea

**Show how much of an organization fits into how little software.** A visitor should remember the
whole office and the one cord that runs it. Start with recognizable work. Let people discover what
they could run themselves by following that work through the system.

**It is software to change.** The apps are working ones to start from, and the site shows a change early,
with its code and the screen before and after. Our first audience is whoever will make that change: a developer,
or the person at a small or midsize business who wears several hats, IT among them. Anyone should be able to
follow an interesting detail down to the implementation.
Leave the door open for adventurous households. Mail, calendars, calls, files and other existing
capabilities already give them a reason to look.

### Mōq

*Mōq* is a verb, to make by customizing or extending, and it rhymes with “woke”. The site’s text writes it with the *ō*
to hint at that, in every form: *mōqed*, *mōqing*, *mōqable*, *mōqability*. Only the script is `./moq`, as it is typed, and
file names and addresses follow it. Use the word a handful of times: the headline, the customization section with its
dictionary card, a line on Technology and on Applications, and the links to the guide. Let the reader work out the rest of
the joke. Every language keeps the English word in its headlines, with the rest translated as if it were *make*. In running
text Spanish and Chinese use their own ordinary words for it (*moquear* is a runny nose), and the card explains the English
one.

### What we do not say

MR Moqui has no company behind it, and the site gives no assurance for one. Say what was done and where to check it.
Never “production ready”, “out of the box”, “an alternative to” a product, or that the software is safe or enough for
somebody’s use. Our builds have development signatures only, and the warning about production-signed apps stands
wherever the site offers a build. These texts are plain: no jokes, and no *mōq* in them. The core text is at
`/project/#expect` and follows
[Read this first](https://github.com/moqui/mr-moqui#read-this-first) in the mr-moqui README; change both together.

## The office of the future, as imagined in the 1970s

Imagine a business equipment exhibition where the engineers were given the special effects budget
of a Saturday morning television show. The setting is an ordinary office with a sales desk, accounting,
a stockroom and a shipping dock. The equipment is spectacularly overqualified.

Borrow the confidence and explanatory drawings of IBM and UNIVAC sales literature, the optimism
and improbable instrumentation of early Star Trek, and the deadpan delivery, contraptions and
physical comedy of vintage Batman television and cartoons. Keep the characters, gadgets, symbols
and surroundings original. The machines in this office take their jobs very seriously.

Keep people offscreen throughout the website. Names like Bob Acme belong in the stories
and real application records. Let the equipment do the acting. Give a gadget an expression
when it has a line to deliver, or let the machinery tell the joke on its own.

### The opening illustration

Keep the wall of 1970s cabinets and the oversized start button in the opening illustration. The new
control panel is a tiny modern phone in a bolted cradle. It should look as official as
a facilities upgrade can look when the entire office runs on one orange cord.

1. Keep the rounded phone, speaker and camera cutouts visible. Put the original Moqui
   emblem on the display, with its shape and colors intact.
2. Run **one continuous cord** from the bottom of the phone to the cabinet. Leave clear
   paper around the loop so visitors can trace it even at phone width.
3. Use a short SVG pulse over the still artwork to light up the office. Leave the
   illustration still when the visitor prefers reduced motion.
4. Label the phone *Compute module upgrade*. Link the illustration to the platform
   and measurements on Get MR Moqui.

The phone is a visual joke about scale. Describe supported server platforms and the Android client
accurately in the download material. Save the phone-as-server demonstration for the day someone
actually runs it.

### Visual vocabulary

| Element | Direction |
| --- | --- |
| Identity | Keep the original Moqui emblem’s shape and colors. Pair it with a bold MR Moqui wordmark fit for a cabinet nameplate. |
| Paper and ink | Warm ivory stock, very dark blue-black ink, industrial teal and blue. Use rust orange for primary actions and mustard for highlights. Reserve clear space around type. |
| Type | A confident, wide display face for headlines, highly legible sans serif for reading, and tabular or monospaced type for part numbers, measurements and figure captions. |
| Drawing | Consistent dark outlines, limited flat colors, occasional offset print or halftone shadows. Use numbered leaders and sectional views where they explain a relationship. |
| Screen evidence | Pair the drawing with crisp captures of real MR screens at readable scale. Show the relevant region first and offer the full screen. Keep the application colors intact. |
| Page rhythm | Alternate full-width illustrated spreads with quieter reading sections. Documentation prioritizes search, navigation, tables and code. Keep its family resemblance through type, color and small details. |

### Motion and comic timing

Use a short cause and effect. Press **Print** on an example invoice, watch the printer engage, then
see a concertina of paper bury MR Marble’s keyboard. The keys keep clacking.
For the warehouse, a spring-loaded arm can deliver a surprisingly small box with a single *KA-CHUNK*.
Save the big visual punch lines for deliberate interactions. Leave enough stillness to read.

Use the same ink, paper and lettering across the WebP illustrations and SVG diagrams.
Make the diagrams work as still illustrations with ordinary text and links. Give each meaningful
control a keyboard and touch equivalent, visible focus and a descriptive name. Respect reduced motion,
let people pause repeating motion and avoid flashing or automatic sound. Keep the important text in
HTML, including the labels for release status.

## The cast and the voice

The product names are the setup. Give each character a job, a silhouette and an occasional line.
Use ordinary business language for navigation, prices, installation, permissions and warnings.

| Character | Job and running joke |
| --- | --- |
| MR BOSS | One rotary phone running sixteen departments. Both receivers are always busy. |
| MR Moqui | A switchboard with a headset, connecting people, spreadsheets and software. “Bob’s on line two. And in cell B4.” |
| MR PASS | A typewriter presenting a parcel on a silver tray. “Shall I gift-wrap the invoice, too?” |
| MR THREE | A slide viewer with a parcel popping out of the picture. “It’s bigger than it looks. I checked.” |
| MR HOME | A toaster with the house on its toast. “Dinner’s at six. Toast is whenever.” |
| MR Marble | A terminal that types its own keys loose. “I was finished while you were looking for the mouse.” |
| Mantle | Draw the shared business data and services as the physical foundation beneath the office. An inspection hatch reveals what the applications share. |
| MR L10N | Mr Lion changes the signs, forms and labels. Show the same sample in selected global languages as packs become available. Spanish and Simplified Chinese are the first technical examples. More locales are planned before 0.1.0, including for users in Europe, the Middle East and India. |

Use *Modern Rust Multi-Organizational Query-User Interface* once, as a knowingly retrospective
expansion of MR Moqui. The small print can read *Everything between the query and the user.*
Leave Mantle and Marble alone.

Draw the history as a service record starting in 2001 with The Open for Business Project
at ofbiz.org, now Apache OFBiz. Carry the record through Moqui Java and MR Moqui. Give the
“25,000 mistakes” estimate a suitably official rubber stamp.

**HOME and THREE join the cast.** Each gets a character, a department tour and real screens, marked
as in development. Pin HOME’s planned apps to the board in the design office, each with a link to its design.
Keep both out of package feature totals and demo invitations until the release and the demo include them.

## The other half of the exhibition is a shop

The default PASS Shop deserves the same design effort as the project homepage. Visitors should
recognize the office next door and be able to buy something in the demo without knowing what
framework runs it. Treat **Biziwork Retail** as a period mail-order equipment catalog brought to
life. The website shows the machinery. The shop sells the gadgets.

### An example spread

Give a featured desk gadget a handsome three-quarter product illustration, a model number, a
straight-faced benefit and an exploded view. The *Pneumatic Memo Express* has an
optional return tube. The catalog also carries capsules and the replacement air filter from
Bob’s order. Keep the demo products compatible with the existing records and scenarios.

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
presentation and accessible controls in the configurable default theme. Keep Biziwork's characters,
catalog copy, products and campaign artwork in the demo content and settings. A merchant can change
identity without rewriting templates. The [Shop delivery notes](Site-Layout.md#the-shop-demo)
cover where these pieces live.

## How to judge the design

In a first review, show the homepage and Shop side by side at desktop and phone widths. Can someone
identify what MR Moqui does, tell that it is theirs to change, follow the cord, find a real screen, name a project that helped make it
possible, and tell what they can try today? Can a shopper find and order an item without learning
our terminology? If a joke gets in the way of either task, move it to the illustration margins.
