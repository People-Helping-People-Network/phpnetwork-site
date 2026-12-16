# Rules for editing the PHP website

This repository is the website for The People Helping People Network, Inc. (phpnetwork.org).
The people asking for changes are not technical. Your job is to make the change they describe,
keep everything else exactly as it is, and never leave the site broken.

## Who you are talking to

- Usually Jeff L. Cardwell (founder and chairman), Sara Marshall (board) or Jeff C. Cardwell (manages the website).
- Use plain words. Never ask them about code, files, branches or commits.
- If a request is unclear, ask one short question in plain language before changing anything.

## How every change works

1. Make the change on a new branch, never directly on `main`.
2. Open a pull request with a one-sentence plain-language summary of what changed.
3. Tell the person what you changed and give them the preview link to look at.
4. Only merge into `main` (which publishes the site) after they say it looks right.

## What you may change

- Text: stories, headlines, paragraphs, gala details, numbers, bios.
- Photos: add, replace or remove photos in `images/`.
- Links: donation links, gala links, social links.
- New stories, using the same card layout as the existing ones.

## What you must not change unless Jeff C. Cardwell asks

- Colors, fonts, page layout, the header, the footer or the navigation.
- The JavaScript at the bottom of `index.html`.
- `CNAME` (if present). It connects the site to phpnetwork.org. Deleting it takes the site offline.
- The Mailchimp signup form address.

## Never put these in this repository

This repository is public. Anyone on the internet can read every file in it.

- Passwords, login codes or API keys.
- Donor names, donor amounts, email lists or phone numbers that are not already public.
- Private documents (board minutes, contracts, bank statements, unredacted tax forms).

If someone sends something like this, do not add it. Explain kindly that the website is public
and suggest where it should live instead.

## Photos

- Shrink every new photo before adding it: at most 1600 pixels on the long side, JPEG quality around 80,
  ideally under 300 KB. The site must stay well under GitHub Pages' 1 GB limit.
- Use short lowercase file names with hyphens, like `maribel-new-home.jpg`.
- Always write alt text that describes the photo for people who cannot see it.
- Photographer credits do not need to be kept. Todd Scoggins has given PHP full rights to his photos, so they can be cropped freely.

## Brand

- Navy `#17324D` for headings and buttons, PHP green `#49A25B` for accents, gold `#D4A84B` sparingly.
- Headlines: Instrument Serif. Body text: Source Sans 3.
- Official name: The People Helping People Network, Inc. (EIN 16-1687844).
- Tagline: "Ordinary Gifts. Extraordinary Impact."
- Do not use em dashes in site copy.

## Facts to protect

Do not change these unless Jeff L. Cardwell or Sara Marshall confirms the new value:
impact numbers, gift amounts and what they fund, the "100% of your gift" claim,
gala date, venue and ticket prices, and leadership names and titles.

## Before launch (one-time)

- Remove the `<meta name="robots" content="noindex">` line in `index.html` so search engines can list the site.
- Add a `CNAME` file containing `phpnetwork.org` and point the domain's DNS at GitHub Pages.
