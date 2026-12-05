# Basel Kareem – Portfolio

Static site: open `index.html` (works offline) or upload the whole folder to any host (Netlify, GitHub Pages, cPanel…).

## Add / edit / remove a project
Edit `data/projects.js` only. Copy an existing entry in `PROJECTS`, then:
- put images in `media/img/` as `name.webp` (full size) and `name-t.webp` (≈640px thumbnail);
- put videos in `media/vid/name.mp4` and a poster in `media/img/name-poster.jpg`;
- documents go in `media/doc/` and are linked with `doc:"file.pptx"`.
Set `featured:true` to show it in "Featured projects". Delete an entry to remove it.

## Contact, social links, certificates
In `data/projects.js`: fill `SITE.formEndpoint` (e.g. a Formspree URL) or `SITE.email`, and the `SITE.social` URLs (empty ones stay hidden).
Add certificates to `CERTIFICATES` as `{title:{ar,en}, img:"media/img/cert1.webp"}`; the section appears automatically.
