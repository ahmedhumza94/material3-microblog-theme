# Material 3 for Micro.blog

A responsive Material Design 3 theme/plugin for Micro.blog, previewed with the content from humza.blog.

## What's included
- A signature hero that mixes neuroimaging styling (dark viewer-style panel, voxel grid, blue→red fMRI activation colorbar) with an analytics-consultancy panel (KPI cards for posts/topics/latest, a posts-by-year cadence chart, and an Observe → Model → Interpret method strip). The KPI numbers are computed from your real blog, not placeholders
- A Pawel Karniej-style hero headline: the emphasized phrase sits on its own italic serif line with a thin hand-drawn SVG scribble under it — a single currentColor stroke that curves and doubles back, drawing itself in on load (respects reduced-motion)
- Material 3 tonal color tokens for light and dark mode (follows the visitor's system setting)
- Sticky top app bar on larger screens, bottom navigation bar on phones
- Profile card + post feed layout that collapses to a single column under 820px
- Elevated post cards, category chips, pill buttons, rounded code blocks and images
- Syntax highlighting in code blocks (Kotlin, HTML, JavaScript/TypeScript, Python, CSS, and more) with a language label and Copy button, in matching light/dark Material 3 token colors. Self-contained — no CDN — and Hugo/Chroma-highlighted blocks are styled with the same palette instead of being re-highlighted
- Home, list, single post, and archive templates, with Micro.blog plug-in CSS/HTML/JS hooks preserved

## Install on Micro.blog
1. Put this `material3-microblog` folder in a GitHub repository.
2. In Micro.blog, go to Design → Edit Custom Themes → New Theme (or New Plug-in) and enter the repository URL.
3. Preview it on your blog, then apply it when you're happy. Keep your current theme around so you can switch back.

## Customize
- Colors live at the top of `static/css/material3.css` as `--md-*` tokens. Change `--md-primary` and the container colors to re-seed the palette.
- Corner shapes are `--radius-xl/lg/md`.
- The hero headline and method strip live in `layouts/partials/hero.html` — edit the words there; the underline is the inline SVG inside the `<em class="scribble">` element
- The profile card uses your site title and description from Micro.blog settings.
