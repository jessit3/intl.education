# Build notes

`globe.js` is generated: it bundles d3-geo (ISC license, © Mike Bostock) with Natural Earth 1:110m land data via world-atlas (public domain). It draws the turning globe on the home page.

`compass.js` and `compass.css` are the guided compass. It opens from the globe on the home page and from any link with `data-compass`; other pages link to `./#compass`. The words and the routes are at the top of `compass.js`.

`kids.html` is for children and must never load `consent.js`, analytics, Clarity or the Meta pixel. Picking "Kid" on the home page sends visitors there.

## The free quests (January 2027)
- Every compass path ends at a free quest for the chosen skill. The four PDFs in `quests/` are branching games in brand colors: two wheels (words, feelings) and two simple arrow boards (money, AI). Page two explains why it matters, with real references. Check the source before changing a research line.
- Grown-ups give a first name and email in the FEA Create form "Compass Quest freebie" (`FORM` in `compass.js`), then land on `quest-cards`. Children never see the form.
- Form links carry the audience and skill only. Never put a name, email or child's age in a link.

## Home page, top menu and helper
- Green and gold belong to the compass only. Everything else uses the brand colors in `styles.css`. Home page layout is in `home.css`; tabs and rotating quotes are in `home.js`.
- The top menu and the "Where would you like to start?" tabs spell the name: Inspire (who it is for), Nurture (skills), Transform (challenges), Learn (how to join in). Each has one color, set in `styles.css` (.n-inspire and so on). If you change one, change both, on every page.
- Every item opens a card first (what it is, what happens next, one button). Edit the cards in `P`, `NEXT`, `PICK` and `ALSO` in `compass.js`.
- Links from anywhere: `./?go=money`, `./?go=door`, `./?go=school`, `./?quest=words`.
- `ask.js` is the helper at the bottom right. It matches words to written answers. It is not an AI, and it saves and sends nothing. Update its dates and prices when a program changes.
- `free-quests` is the page search engines can find. `quest-cards` is the private thank-you page after sign-up (noindex).
- The home page questions appear twice: in the page and in the FAQ data in the head. Keep them the same.
- The nine Rebels sundae is drawn in `index.html`; the clicks and lines are in `home.js`.
- 1:1 prices are only in `info/1to1-info.pdf`, which robots.txt asks search engines to skip. Keep them off the pages.
