# Build notes

`globe.js` is generated: it bundles d3-geo (ISC license, © Mike Bostock) with Natural Earth 1:110m land data via world-atlas (public domain). It draws the turning globe on the home page.

`compass.js` and `compass.css` are the guided compass. It opens from the globe on the home page and from any link with `data-compass`; other pages link to `./#compass`. The words and the routes are at the top of `compass.js`.

`kids.html` is for children and must never load `consent.js`, analytics, Clarity or the Meta pixel. Picking "Kid" on the home page sends visitors there.

## The free quest (January 2027)
- Every compass path ends at the same freebie: a printable quest card for the skill they chose. The four PDFs are in `quests/`.
- Grown-ups give a first name and email in the FEA Create form "Compass Quest freebie" (`FORM` in `compass.js`), then land on `quest-cards`.
- The form link carries the audience and skill (for example `utm_campaign=quest-parent`, `utm_content=money`). Never put a name, email or child's age in a link.
- Children never see the form. They get a challenge on the page and a button to fetch a grown-up.
- Home page layout lives in `home.css`. The globe is the one button that opens the compass. The four pictures open it one step along.
