# The Crafty Cookie, unofficial design concept

Submitted for the TaskMarket brief "Design a custom website for an existing home bakery: The Crafty Cookie".
Public link: **https://ahmed5261.github.io/crafty-cookie-concept/**
Built 30 December 2026. Source ZIP is in the same submission; this page carries the same text.

## What this is

A two page concept site: a front page that tells the story and shows the work, and a full price board. Orders, deposits and messages all stay on Bakesy, where she already runs the shop. There is no checkout, no cart, no database and no admin here.

Every "Order request" button on the site opens her real Bakesy order request form:
https://bakesy.shop/order-request/new/81d20fed-ff60-4a15-919b-476c94c9cbfc

The "Availability" links open her live Bakesy storefront, which is where her availability sits today. Bakesy does not expose a separate public calendar URL that I could verify, so I did not invent one.

## Sources used

All of these were read directly on 30 December 2026:

- Her Bakesy storefront, https://bakesy.shop/b/the-crafty-cookie. Product names, prices, her "About" text, her "Capabilities & Pricing" section, the policy block (order minimum, deposit, lead time) and the notice that decorated sugar cookies are no longer being taken.
- Her FAQs and rules page, https://bakesy.shop/b/the-crafty-cookie/faqs. The pickup rule, the non refundable but movable deposit rule and the "no two people do anything alike" rule are quoted from there.
- Her reviews page, https://bakesy.shop/b/the-crafty-cookie/reviews. The six reviews on the front page are published there with these names, "Verified Order" marks and relative dates. The 245 ratings figure is from the same page.
- Her gallery, https://bakesy.shop/b/the-crafty-cookie/gallery. The twelve photos in the gallery strip come from it.
- Her own contact and social links, as published in the storefront header and footer: text 304 619 5070, Instagram @thecraftycokie72, Facebook /thecraftycookie72, TikTok @the_crafty_cookie. The Instagram handle is spelled that way on her own site, so I kept her spelling.

Product prices on the board were read from the storefront the same day. They are hers, unchanged, including the "Starting at" ones.

## Design decisions and why they fit this bakery

- **One woman, not a factory.** The page says it plainly, because that is what the storefront shows: no team, no delivery, Friday pickups. The About section uses her own words rather than a written brand story I made up.
- **Paper, cocoa and butter.** The palette comes from the product: cream paper, cocoa brown, a butter yellow and a jam red. No pastel bakery cliché, no gradients, no stock illustration.
- **A price board, not a product grid.** Her catalogue is 38 items with wide price spread, from a $6 dumpling cake pop to a $285 three tier cake. A dotted leader board, like a bakery's counter card, reads better than a wall of identical cards, and it puts the price where a customer looks first.
- **Photos treated as prints.** The storefront's photos are square and small, so they are shown as square prints with a cream mat, a slight tilt and a shadow, which makes them feel deliberate at that size.
- **The rules are not buried.** Pickup only, no delivery, Friday, $40 minimum, deposits, rush fee, card fee. Those rules cause the most friction in a home bakery, so they get their own section and a short three step explainer.
- **Mobile first.** Sticky header with a full width order button, one column board, tap a row to open its photo. The desktop adds the hover peek that follows the cursor along the board.

Type is Fraunces for display, Work Sans for text and Space Mono for labels and prices. The site is plain HTML, one stylesheet and one small script, no framework and no build step.

## Assets that need permission before commercial publication

Every photo on this site belongs to The Crafty Cookie and is used here for this demonstration only:

- 38 product photos, plus the gallery set, served from her own Bakesy image host (static-production.bakesy.app). They are hot linked rather than copied, so they are not redistributed with this submission.
- Her written words: the About text, the policy block, the rules page and the review quotes. The reviews are public, but republishing them on a new site should be cleared with the reviewer and with her.
- Her Instagram, Facebook and TikTok links, and her phone number, as published on her storefront.
- The name "The Crafty Cookie" and any logo or wordmark. The small cookie mark in the header is a placeholder I drew, not her logo. I could not verify a logo file, so I did not use one.

For a real launch: replace the hot linked photos with her originals, clear the review quotes, get a proper logo and confirm the phone number and handles with her.

## What I could not verify, and left out

- **Logo.** No logo file was available to verify. The mark in the header is a placeholder.
- **Category pages.** Her category pages (Party Items, Offerings, Fall Collection, Gluten Free, Holliday Rolls) sit behind a browser check that I did not bypass, so I could not read which product sits in which category. The five sections on the board are grouped by product type from the product names instead. Nothing was invented to fill the gap.
- **FAQ text.** Her FAQs page only shows headings until the accordions open; the rules block did open and is quoted. No FAQ answers were written by me.
- **Availability.** No public availability calendar URL was reachable, so availability buttons point at her storefront.
- **Product level Bakesy links.** The storefront does not expose a per product URL that I could verify, so product rows lead to her order request form rather than to a made up product page.
- **Reviews beyond the first page.** I used the six published reviews that were visible, with their own dates, and did not sample or summarise the rest.
- **Gluten free, fall and holiday ranges.** Listed in her navigation, but without readable contents, so they are not presented as categories on this concept.

## Technical

- `index.html`, `menu.html`, `styles.css`, `main.js`. No dependencies beyond Google Fonts.
- `noindex, nofollow, noarchive` on both pages, and no analytics, cookies or third party scripts other than the font stylesheet.
- Visible notice on every page: "Unofficial design concept. Not affiliated with The Crafty Cookie."
- Accessibility: skip free single column flow, focus states on every link and button, alt text on every photo, the gallery is keyboard operable (arrows and escape), and motion respects `prefers-reduced-motion`.
