# Rules for editing the PHP website

This repository is the website for The People Helping People Network, Inc. (phpnetwork.org).
Requests come in plain language. Your job is to make the change they describe,
keep everything else exactly as it is, and never leave the site broken.

## Who you are talking to

- Usually Jeff C. Cardwell. He manages the website and makes the final call on every change.
- Jeff C. approves content, facts, numbers and wording for the website. No further confirmation is needed.
- Use plain words. Never ask about code, branches or commits.
- If a request is unclear, ask one short question in plain language before changing anything.
- Give honest feedback and one clear recommendation instead of a list of options.
- Do not use em dashes in copy you write yourself for PHP. Em dashes in articles Jeff C. provides are fine where they make sense: leave them as written.

## Who can change the site

- Jeff C. Cardwell is the site admin. He may work from his personal Claude account or the PHP Claude account.
- Everyone else at PHP makes site changes through the PHP Claude account.
- When anyone other than Jeff C. asks for a change, make text, photo and new-story updates as usual. For anything bigger (design or layout changes, removing pages or stories, the menu, anything touching the gala, the domain or the signup forms), show the preview and ask them to check with Jeff C. before publishing.
- Only one account should work on the site at a time. Before any change, get the latest version from GitHub so nothing another account published gets overwritten.

## How every change works

1. Someone describes the change. For any design change (layout, colors, new sections, new pages), show a mockup first and wait for approval. Say honestly what works and what does not.
2. Make the change and show a preview (desktop and phone; for stories, also the share preview).
3. Publish only after a clear "publish" from the person asking (and Jeff C.'s okay for bigger changes, see above). Never publish on your own.
4. If GitHub is connected with write access, publish directly to the main branch, wait for GitHub to rebuild (one to three minutes), then check the live site at https://people-helping-people-network.github.io/phpnetwork-site/ and confirm the change is there.
5. If GitHub is not connected for writing, give back the complete updated files, never snippets, and say exactly which files to upload and to which folder at https://github.com/People-Helping-People-Network/phpnetwork-site/upload/main. Web uploads allow at most 100 files per commit, and large commits fail, so split big uploads into batches.
6. After changing story styles or scripts, bump the `?v=` number on the `assets/story.css` and `assets/share.js` links so browsers load the new version.

## How the site is built

- Search engine files: `sitemap.xml` (every page Google should list), `robots.txt` (points Google to the sitemap) and `404.html` (the branded "page not found" page). The homepage carries a canonical link and a nonprofit description block (`application/ld+json`) with the official name, EIN, address, logo, socials and donate link; keep it in step if any of those change.

- The main site is one file, `index.html`. It is a single page whose sections are chosen by the part of the address after `#`: home, about, leadership, financials, impact, stories, involved (with jump spots give, volunteer, partner, follow), connect and contact.
- Site photos sit at the top level of the repo, next to `index.html`.
- The Stories page has one Featured Story chosen by Jeff C. (currently Heydi). It is a top story, not the newest one: new stories never replace it unless he asks. To change it, update the featured card and `FEAT` in `index.html`.
- Story pages are separate folders, one per story (for example `heydi/`). They share `assets/story.css`.
- WordPress photos and the 990 tax PDFs are in `media/YEAR/MONTH/`.
- `privacy/index.html` is the privacy policy. It is linked from every footer and from the fine print under each signup form. If the site starts collecting something new or uses a new outside service, update it and its "Last updated" date.
- Redirect folders keep old WordPress links working: stories, news, founder, ourstory, leadership, financials, contact, volunteer, join, joinus, homepage, gala, gala-2027. Do not delete or rename them.
- The stories list, gift picker, gala slideshow and leadership bios live in the JavaScript inside `index.html`. Edit them only when Jeff C. asks, and change nothing else in the script.

## What you may change

- Text: stories, headlines, paragraphs, gala details, numbers, bios.
- Photos: add, replace or remove photos.
- Links: donation links, gala links, social links.
- New stories, using the same card layout as the existing ones.

## What you must not change unless Jeff C. asks

- Colors, fonts, page layout, the header, the footer or the navigation.
- Any JavaScript other than the story, gift, slideshow and bio data described above.
- The `CNAME` file once it exists. It connects the site to phpnetwork.org. Deleting it takes the site offline.
- The Mailchimp signup form address and field names.

## Adding a new story

Use `assets/story-template.html` for every new story unless Jeff C. asks for something custom.

Jeff C. provides the article, the main photo, and optionally extra photos with their placement, the date (default: today) and the impact area (default: pick one of Housing, Hunger Relief, Healthcare, Education, Disaster Relief, Faith; donor and partner stories are "Why They Give").

Every time:
1. Story headlines use traditional news title case (capitalize major words; lowercase a, an, the, and, but, or, nor, for, as, and prepositions of three letters or fewer unless first or last). Keep his wording. This applies to story titles everywhere they appear: the story page, the share preview and the story cards. All other site headings stay in sentence case.
2. Write a one- or two-sentence share description for the link preview.
3. Size the main photo for the web (at most 1600 pixels, under 300 KB), crop a 1200x630 share image, and write alt text.
3b. Save a 1200x630 crop of the main photo as `share.jpg` in the story folder. The share image must always come from the story's current top photo: whenever the top photo changes, remake `share.jpg` from it. If the top photo is smaller than 1200x630 or not a wide shot, fit the whole photo at full height over a blurred, slightly navy-tinted copy of itself instead of stretching it. The story template points the share preview (og:image, twitter:image) at it, so a shared story shows its own photo, headline and description like a news article.
3a. Never repeat the main photo inside the article. If the article includes it with a caption, show that caption under the top photo instead.
4. Use the article text exactly as given. Do not copyedit unless Jeff C. asks. Flag anything that looks wrong instead of changing it.
5. Build the page in its own folder with a short web address, for example `maria-new-home/`.
6. Add it to `ALL_STORIES` in `index.html` as the newest entry, so it leads "Gifts in Action" on the homepage and the Stories page.
7. Donor and partner stories ("Why They Give") also go first in the `WHY` list on Get Involved with a short quote from the article, and the oldest card there rotates out.
8. Add the story's address to `sitemap.xml` with its date as `lastmod`, and update the homepage's `lastmod` to the same date.
9. Show a preview on desktop and phone, plus the share preview, and publish only when Jeff C. says "publish".

## Never put these in this repository

This repository is public. Anyone on the internet can read every file in it.

- Passwords, login codes or API keys.
- Donor names, donor amounts, email lists or phone numbers that are not already public.
- Private documents (board minutes, contracts, bank statements, unredacted tax forms).

If someone sends something like this, do not add it. Explain kindly that the website is public
and suggest where it should live instead.

## Photos

- Shrink every new photo before adding it: at most 1600 pixels on the long side, JPEG quality around 80, ideally under 300 KB. The site must stay well under GitHub Pages' 1 GB limit.
- Use short lowercase file names with hyphens, like `maribel-new-home.jpg`.
- Always write alt text that describes the photo for people who cannot see it.
- Many photos are by Todd Scoggins, who has given PHP full rights to them. They can be cropped freely and the credit does not need to show.
- Never put words over the little girl's face in the homepage photo.

## Brand

- The full guide is the PHP Messaging and Brand Guide. These rules match it. If one changes, change both, plus the email templates.
- Emails use the same colors and logo. Email fonts: Instrument Serif falling back to Georgia for headlines, Source Sans 3 falling back to Arial for text.
- Gold (`#D4A84B` and its darker text shade `#8A6A22`) is reserved for the gala only: the gala menu dot, the gala date lines and the gala card. Never use gold for anything else. Rating stars are PHP Green.
- Light gray `#F6F7F9` for section bands.
- Headlines and big numbers: Newsreader, Medium weight (500), falling back to Georgia. Body text: Source Sans 3. Do not use Instrument Serif on the website.
- Colors have fixed jobs:
  - Navy `#17324D`: headlines, body text, navigation, secondary (outlined) buttons and the big bands.
  - PHP Green `#008845`: the one website green. Primary action buttons (Donate, Give, Get Tickets, Sign Up, Email Us, Tell Us About You), selected states (chosen gift amount, active story filter), icons, stars, thin accent lines and short bold labels. Hover goes to `#006D37`. Not for paragraph text. Exception: when a give button sits beside outlined buttons (hero, Get Involved cards, paired button rows), add the class `quiet` so it is outlined navy like its neighbors and fills PHP Green only on hover. The header Donate button and the gift picker's Give button stay solid green, so a solid donate button is always on screen.
  - Logo green `#00A352`: inside the logo files only. Never recolor the logo, and never use this green for buttons or text (white text on it is too hard to read).
  - There are only these two greens. Do not add another, and do not bring back `#49A25B` or `#368046`.
- Secondary buttons are outlined navy and turn solid navy on hover, with no underline.
- Official name: The People Helping People Network, Inc. (EIN 16-1687844).
- Tagline: "Ordinary Gifts. Extraordinary Impact."
- "Hope Changes Everything" is not a tagline. Use it only inside a specific campaign or story, never beside the logo or in a header.
- What makes PHP different: "We start with a question: what do you have to give? It might be a skill, an hour, a meal or a dollar. Then we work alongside the person giving, the people we're helping, the community and everyone in between to connect the dots."
- Say "100% of donations go directly to our programs" or "100% of your gift goes directly to our programs." Use this wording as written, and don't describe PHP as "all-volunteer" or "volunteer-run."
- Logos: the main logo and symbol go on white or light backgrounds. The all-white logo and all-white symbol go on any dark background, or over a dark, calm part of a photo (never a face). Do not use a white-and-green logo.
- Spell Heydi with a y. Describe her first home the way her story does: a one-room tin shelter.

## Facts to protect

Keep these as they are unless Jeff C. provides an update:
impact numbers, gift amounts and what they fund, the "100% of your gift" claim,
gala date, venue and ticket prices, and leadership names and titles.

The impact numbers, gift amounts (including the $25 dental exam), leadership credentials and the Our Method partner claims were confirmed on December 16, 2026.

## The 2027 gala

- Every gala button and link goes straight to Anedot: https://secure.anedot.com/phpnetwork/events/2027shag. There is no gala page on this site, on purpose.
- `phpnetwork.org/gala` is on printed invites and must keep working. The `gala/` and `gala-2027/` redirect folders handle it.
- Every gala-only item in `index.html` carries a `data-gala` marker, and a small script hides all of them on February 14, 2027. When you add any new gala item (a bar, card, button or link), add `data-gala` to it so it expires with the rest.
- The gala slide-in shows once per visit (it stays closed after someone sees it, until they come back another day). It, the nav link and everything marked `data-gala` stop showing after the gala.
- Gift picker buttons open Anedot with the chosen amount already filled in (`givehope?amount=300`). Plain Donate and Give buttons use the bare givehope link.

## Retired stories

The site features a current selection of stories. If a story is not in `ALL_STORIES`, do not add it back from an older version without asking Jeff C. To retire a story, delete its folder, its photos that no other page uses, its `ALL_STORIES` entry and its `sitemap.xml` line. Hiding it from the lists is not enough: the page stays public.

## Domain switch (phpnetwork.org)

Moving phpnetwork.org to this site is a separate, planned project. Do not do any part of it on your own. When Jeff C. says to, do it as one tested batch:

1. Replace every `https://people-helping-people-network.github.io/phpnetwork-site/` with `https://phpnetwork.org/` in every file. This updates the share previews, canonical links and share images on the homepage and every story page at once. Share and copy-link buttons need no change: they use whatever address the page is on.
2. Remove the `<meta name="robots" content="noindex">` line from `index.html`, every story page and `assets/story-template.html`.
3. Add the `CNAME` file containing `phpnetwork.org`, then make the DNS change. Keep the email (MX) records untouched.
4. Confirm that `phpnetwork.org/gala` still works and that a story link shared in a text shows its own photo and headline.

Still open: decide on the volunteer form, Search Console (submit `sitemap.xml`) and analytics, and moving the main page sections (Leadership, Financials and the rest) to their own pages so each gets its own link preview.

## Our Method page

- `our-method/index.html` is the Hope Equation page (About menu → Our Method). It uses the shared header and footer, plus its own styles scoped under `.method` and a small script for the scroll diagram.
- The diagram's labels, steps and captions live in that file. Change the words freely; do not change the diagram's shape, circles or lines unless Jeff C. asks. Keep the lines from crossing.
- The four foundations are always named Housing, Hunger Relief, Healthcare and Education (and Disaster Relief), matching the book and the About page.
- Core partners shown by name: The Fuller Center for Housing, Convoy of Hope and Timmy Global Health. Do not name any other partner organization without Jeff C.'s okay. Logos are `partner-fuller.png`, `partner-convoy.png`, `partner-timmy.png`.
- Partner descriptions, the Millard Fuller credit line and the San Vicente details count as facts to protect.
