# Build notes

`globe.js` is generated: it bundles d3-geo (ISC license, © Mike Bostock) with Natural Earth 1:110m land data via world-atlas (public domain). It draws the turning globe on the home page.

`compass.js` and `compass.css` are the guided compass. It opens from the globe on the home page and from any link with `data-compass`; other pages link to `./#compass`. The words and the routes are at the top of `compass.js`.

`kids.html` is for children and must never load `consent.js`, analytics, Clarity or the Meta pixel. Picking "Kid" on the home page sends visitors there.
