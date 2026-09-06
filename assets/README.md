# Assets

Placeholder gradients are used everywhere in place of real images. Swap them for
your own files as follows:

1. **Home hero** — `index.html`, `.hero` section. Add an `<img>` or `<video>`
   inside `.hero` (before `.hero__overlay`) sized to fill the section, e.g.:
   ```html
   <img class="hero__bg" src="assets/hero.jpg" alt="" />
   ```
   and in `css/style.css` add `.hero__bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }`.
   Then delete the `.hero__placeholder-note` block. Recommended: a large
   landscape photo, at least 1920px wide.

2. **Works / Projects thumbnails** — in `works.html` / `projects.html`, replace
   each `<span class="grid__thumb">…</span>` with:
   ```html
   <span class="grid__thumb"><img src="assets/works/01.jpg" alt="Untitled Work One" /></span>
   ```
   Square images work best (or anything — `object-fit: cover` will crop to
   square). Recommended: at least 800×800px.

3. **About photo** — in `about.html`, replace the `.about__photo` placeholder
   div's contents with an `<img src="assets/about.jpg" alt="Universal Good" />`.
   Recommended: a 4:3 landscape or portrait photo, at least 1200px on the long
   edge.

Put the actual image files directly in this `assets/` folder (or subfolders
like `assets/works/`) and update the paths above to match.
