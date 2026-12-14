# Raddha Caterers — Website

Static, framework-free marketing site for **Raddha Caterers, Surat** ("Your Trust Is Our Symbol").
It runs on GitHub Pages as it is: every link and asset uses relative `./` paths, so it also works under a repository subpath such as `username.github.io/raddha-caterers/`.

## Structure

```
index.html        Home: hero, trust bar, events, cuisines, packages teaser, testimonials, WhatsApp CTA
about.html        Story, philosophy, hygiene standards, team, why families trust us
services.html     Weddings, engagements, family functions, corporate, community, outdoor
menus.html        Searchable, tabbed explorer of all dishes from the menu book
packages.html     Six packages, comparison table, instant estimator, WhatsApp handoff
rules.html        Payment terms, booking rules, service timings, venue rules, FAQ accordion
gallery.html      Filterable photo grid, lightbox, event-video section
contact.html      Contact details, validated inquiry form (WhatsApp / email), map
404.html          Branded not-found page
.nojekyll         Tells GitHub Pages to serve files as they are
assets/css/style.css        Brand styles, layout and animations
assets/js/menu-data.js      All dishes and packages: edit menus and prices here
assets/js/main.js           Shared header/footer, menus, estimator, gallery, forms, plus the SITE settings
assets/images/              Logo (PNG from the menu book and an SVG recreation), favicon, line-art motifs, dish photos
assets/raddha-caterers-menu-book.pdf   Downloadable menu book
```

## Common edits

| What | Where |
|---|---|
| Phone numbers, WhatsApp number, email, address | `SITE` at the top of `assets/js/main.js` |
| Business hours | `SITE.hours` (blank because the menu book doesn't state them) |
| FSSAI licence number (shows in the footer) | `SITE.fssai` |
| Customer reviews | `SITE.testimonials`: add only real reviews |
| Event videos (YouTube or mp4) | `SITE.videos` |
| Hero background video | `SITE.heroVideo` (e.g. `./assets/videos/hero.mp4`) |
| Dishes and package rates | `assets/js/menu-data.js` |
| Gallery photos | copy a `<button class="g-item">` block in `gallery.html` |

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `raddha-caterers`) and upload the **contents** of this folder to it, so that `index.html` is at the root.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)` and save.
3. After about a minute the site is live at `https://<username>.github.io/raddha-caterers/`. To use `www.raddhacaterers.com`, add it under **Custom domain** and point the domain's DNS `CNAME` at `<username>.github.io`.
