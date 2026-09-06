# Universal Good — website

A 4-page static site for Universal Good (by 土土 tutu), in the spirit of
[yurikotakagi.com](https://yurikotakagi.com): a fixed top-left logotype, a
plain uppercase nav, a full-bleed home hero, and bare square-thumbnail grids
on a dark green-black ground. No copy, images, or code were copied from that
site — this is an original build inspired by its layout and typographic
rhythm.

## Structure

```
index.html         Home — full-bleed hero + logotype + nav
works.html          Works — 3-column placeholder grid
projects.html       Projects — 3-column placeholder grid
about.html          About — placeholder photo + bio + contact
css/style.css       Design tokens, header/nav, grid, about, footer, responsive
js/main.js          Mobile menu toggle
assets/             Put your hero image, grid thumbnails, and about photo here
                    — see assets/README.md for exactly where each one goes
```

Plain HTML/CSS/JS — no build step, no dependencies.

## Preview locally

```bash
cd /Users/moos.das/Documents/SLOO/universal-good
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Before you launch

1. **Images** — see [`assets/README.md`](assets/README.md) to swap the
   placeholder gradients for your hero photo, work/project thumbnails, and
   about photo.
2. **Copy** — the Works/Projects titles and the About bio, exhibitions list,
   and contact links are placeholders; edit them directly in the relevant
   `.html` file.
3. **Contact info** — replace `you@example.com` and the `#` social links in
   `about.html` and each page's footer.

## Deploying

Since it's a static site, you can drag-and-drop the whole folder onto
[Netlify Drop](https://app.netlify.com/drop), or connect the folder to
Vercel / GitHub Pages / any static host.
