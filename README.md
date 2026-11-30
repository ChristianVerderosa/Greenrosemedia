# Greenrose Media website

A fast, static rebuild of greenrosemedia.tv. It's plain HTML, CSS and a little JavaScript, with no build step, framework or database. Upload the folder to any web host and it works.

## What's here

```
index.html          Home
talent.html         Talent
portfolio.html      Portfolio (YouTube playlists)
on-location.html    On Location photo gallery
contact-us.html     Contact page + form
home.html           Redirects old /home.html links to the home page
404.html            "Page not found" page
robots.txt, sitemap.xml
assets/css/site.css All styles (colors are set at the top in :root)
assets/js/site.js   Mobile menu, photo viewer, click-to-play videos, contact form
assets/fonts/       Self-hosted fonts (Barlow Condensed + Inter)
assets/img/         Optimized WebP images
assets/img/gallery/ Gallery photos: NAME-600.webp (thumbnail) + NAME-1600.webp (full size)
```

The page URLs match the old site, so existing links and Google results keep working.

## Before going live: connect the contact form (5 minutes)

1. Create a free account at https://formspree.io and add a new form that sends to `info@greenrosemedia.tv`.
2. Copy the form ID (it looks like `xayzabcd`).
3. In `contact-us.html`, replace `YOUR_FORM_ID` in `action="https://formspree.io/f/YOUR_FORM_ID"` with that ID.

Until then, the form shows a "call or email us instead" notice rather than losing messages.

## Hosting

Any static host works. Free options: **Netlify**, **Cloudflare Pages**, **GitHub Pages**. Drag and drop the folder (or connect a Git repo), then point the `greenrosemedia.tv` domain at it in the host's dashboard. The site assumes it is served from the domain root.

## Common edits

- **Text:** open the `.html` file and edit the words between the tags.
- **Header / footer:** these are repeated in each of the 5 pages, so change all 5 (search-and-replace across files in VS Code works well).
- **Phone numbers / email:** search all files for `732-606-0678`, `732-779-1145` or `info@greenrosemedia.tv`. Update both the visible text and the `tel:` / `mailto:` links.
- **Add a portfolio playlist:** in `portfolio.html`, copy one `<article class="video-card">` block. Change the `id`, title, video ID (`data-yt` and the thumbnail URL), and playlist ID (`data-list`).
- **Add a gallery photo:**
  1. Make two WebP copies of the photo: one 600px wide (`name-600.webp`) and one 1600px wide (`name-1600.webp`). Free tool: https://squoosh.app.
  2. Put them in `assets/img/gallery/`.
  3. Copy an existing `<li>…</li>` in the gallery and update the file names, `width`/`height`, and `alt` text. Add `data-caption="…"` to show a caption in the photo viewer.
- **Brand colors:** edit `--brand` / `--brand-bright` at the top of `assets/css/site.css`.

## Testing locally

```
python -m http.server 8000
```
Then open http://localhost:8000.
