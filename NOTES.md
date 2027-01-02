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

## In the workshop (the roadmap pages)
- `workshop`, `my-spark`, `meridia`, `rebels-path` and `would-not-be-read` are built from `workshop.json`. `made-for-one` and `back-a-rebel` have their words in `tools/build-workshop.py`. Don't edit those seven pages by hand.
- `rebel-reader` is only a redirect to `would-not-be-read`.
- Would Not Be Read is a private draft. Never publish its words, characters or file. Its screenshots must stay blurred.
- To update one: change its "stage" (Idea, Building, Testing or Open), "now", "next" or "later" in `workshop.json`, set "updated" to today's date, then run `python3 tools/build-workshop.py`. Or ask Claude: "update My Spark on the workshop page."
- New screenshots go in `img/workshop/` as .webp. Use sample names only, never a real child's.
- After changing the menu or footer, run the script again so these pages match.
- The home page questions follow Inspire, Nurture, Transform, Learn. Keep the same words in the page and in the FAQ data in the head.

## Interest forms (interest.js)
- One FEA Create form ("INTL interest form") serves the whole site. A link with `data-interest="..."` opens it, and that value picks the tag in the workflow "INTL interest form - thanks and tags".
- Use these values exactly: Storytelling, Money sense, People sense, AI and digital, Meridia, My Spark, Rebels Path, Would Not Be Read, Respectful Rebels, Kids Council, Partnerships, Made for One. A new value needs a new branch in the workflow first.
- Everyone also gets the `[lead] newsletter` tag and a thank-you email.
- Never load interest.js on `kids.html`.
- FEA Create: don't use its AI features (Build using AI, AI Studio, Ask AI). They may be charged for.

## Made for One and Would Not Be Read: pictures
- The progress page and the weekly email on `made-for-one` use a made-up child (Sam) and made-up numbers. Never use Leo's real results, grade or course.
- `try.js` runs the small "Try it here" scene on `would-not-be-read`. The scene was written for the page. Never replace it with words from the real story.
