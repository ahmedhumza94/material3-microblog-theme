# Material 3 for Micro.blog

A responsive Material Design 3 theme for Micro.blog, built for and running live at [humza.blog](https://humza.blog). Tested with Hugo 0.91 on Micro.blog. Current live version: **v1.11.16**.

## What's included

- **Rotating signature hero** — three phrases cycle every 5.5 seconds ("Building great customer experiences from the *Space City*." / "Creating websites that are *easy to use*." / "Architecting resilient *apps and systems*."), each with a hand-drawn animated SVG scribble under the emphasized phrase that redraws on every change (arched close to the letters, period left un-underlined). The headline is bottom-aligned within the tallest phrase's reserved height, so the emphasized line, scribble, and progress bars stay stationary; progress bars and a play/pause control let visitors jump between phrases, and autoplay is off under reduced-motion. Subtle neuroimaging/analytics styling accents and Space City skyline line art (fixed size per layout, hidden on phones) complete the hero.
- **Homepage toolkit** — Programming (HTML, CSS, JavaScript, Python, Kotlin), Framework (React, Node, Flask, Django), and Database (PostgreSQL, MySQL, MongoDB, Redis) cards with self-hosted, unmodified logo tiles and names below each, between the hero and the posts. The homepage shows the 3 most recent posts with a "Showing 3 of N posts" count and a link to browse the archive.
- **Finished Reading book cards** — Micro.blog's bookshelf markup is enhanced into Material book cards with covers, a reading-log eyebrow, and Finished chips; new books pick up the styling automatically.
- **Three navigation layouts** — bottom tab bar on phones (Home, About, Finished Reading with a book icon, Archive with a list icon), an expandable, scrollable navigation rail on tablets (600–1024px; 92px rail expands to a 252px sidebar with categories, choice remembered), and a top app bar on desktop. Content stays full-width at every size, and the hero (including category chips) fits above the fold on tablet and desktop, with hero buttons visible on the first screen on phones.
- **Live post search** — filters posts from the blog's JSON feed (`/feed.json`) as you type. The results dropdown matches the search box width at every layout, with its scrollbar clipped inside the rounded corners.
- **Light and dark mode** — Material 3 tonal color tokens, a toggle next to the search box, and the visitor's choice remembered. Light mode is genuinely light, including the hero and code blocks.
- **Readable code blocks** — self-contained syntax highlighting (no CDN) with language label and Copy button; a Wrap on/off toggle (wrap on by default on mobile, choice remembered) and Expand/Collapse for blocks over 24 lines. Hugo/Chroma's inline styles are stripped and re-highlighted with the theme palette so both modes match.
- **Blog furniture** — elevated post cards, category chips under the hero buttons, "Read the latest" and RSS feed buttons, Archive and Finished Reading pages in the nav, and Micro.blog plug-in CSS/HTML/JS hooks preserved.

## Install on Micro.blog

1. In Micro.blog, go to Design → Edit Custom Themes → New Theme and enter this repository's clone URL.
2. Preview it on your blog, then select it when you're happy. Keep your previous theme around so you can switch back.
3. Note: the hero copy, toolkit, skyline, and Finished Reading/Archive links are tailored to humza.blog — edit `layouts/partials/hero.html`, `toolkit.html`, `header.html`, and `footer.html` for your own site.

## Customize

- Colors live at the top of `static/css/material3.css` as `--md-*` tokens. Change `--md-primary` and the container colors to re-seed the palette.
- Corner shapes are `--radius-xl/lg/md`.
- The rotating hero phrases live in `layouts/partials/hero.html` and `static/js/rotating-headline.js`; the underline is the inline SVG inside the `<em class="scribble">` element.
- Toolkit logos are self-hosted SVGs in `static/img/toolkit/`; edit `layouts/partials/toolkit.html` to change the lineup.
