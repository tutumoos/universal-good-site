# Universal Good — website

Static site for Universal Good, a Sogetsu ikebana and floral design studio in Berlin. It's one responsive `index.html` with hash routes (`#/red`, `#/services`, `#/about`, `#/impressum`, …). The pages follow the Figma design: a desktop layout with a side menu, and a mobile layout with a full-screen menu.

- `img/` holds the photos, `media/` the home hero video
- `fonts/` holds the self-hosted Inter, Cormorant Garamond and DM Mono, so the site makes no third-party font requests
- The site is served by GitHub Pages at universalgood.de (see `CNAME`)

Run it locally with `python3 -m http.server 8733` and open http://localhost:8733.
