# What I Carry

An interactive backpack for a philosophy final project: nine objects, nine questions, three chapters.
Plain HTML, CSS and JavaScript. No build step. Open `index.html` to run it.

## Files

| File | What it is |
|---|---|
| `content.js` | **All the writing.** Edit only this file to change text. |
| `index.html` | The interactive backpack |
| `essay.html` | "Read as essay": everything in order, printable (the grading version) |
| `css/style.css`, `css/essay.css` | Look and layout |
| `js/app.js` | Pockets, object pages, packing list, progress, ending |
| `js/interactions.js` | The nine interactions |
| `js/drawings.js` | All the SVG drawings |
| `images/` | Put `schafler.jpg` here. A drawing shows until you do. |

Every `[TODO: ...]` shows up highlighted in yellow on the site (and in grey when printed), so you can find what's left.
Packing-list progress is saved in the browser. To reset it, use "Unpack everything" on the final page.

## Everything still marked TODO (all in `content.js`)

**Site and framing**
- Your name; course, professor and semester
- Introduction paragraph (what the class was, why a backpack)
- Conclusion (final reflection page and end of essay)

**1. Question mark (Socrates & Plato)**
- Snow-day story setup
- Your friend's name in the dialogue
- The snow-day dialogue lines (add or remove lines as needed)

**2. Dreaming eye (Descartes)**
- Your reflection

**3. Mask (Nietzsche)**
- Your examples of labels
- How "The Sound of Silence" connects (title and theme only, no lyrics)
- Replace the example labels (Quiet, Smart, Athlete, Fine) with your own, plus the fifth label and what it leaves out
- Margin note: Conrad

**4. Compass (Aristotle)**
- Your reflection on bad / good / better / best
- Replace the "friend asks for help moving" example on the second dial (optional)
- Margin note: Riddle

**5. Rulebook (Kant)**
- Your three questions in your own words (lying to protect someone, enjoying service, duty with bad results)

**6. Hiking boots (Kierkegaard)**
- The Schäfler story
- Photo: add `images/schafler.jpg`, write its alt text and caption

**7. River stone (Taoism & Kabat-Zinn)**
- Your meditation experience
- Your conversation with your left pinky toe
- Your haikus (two slots; add more in the same format)
- Margin note: Weil

**8. Empty bowl & cross (Gandhi & Bonhoeffer)**
- Your fasting experience
- The last line of the "locked" passage (what you'd keep choosing even when it costs you)
- Margin note: Hafen

**9. Second backpack (Levinas & Robinson)**
- Robinson's full name, dates and work
- The sauna story
- Your roommate's name
- The conversation: 4 "scoring" lines, then 3 lines that appear after the scoreboard is put away
- Margin note: Terry Warner

**Sources**
- Translator, publisher and year for all 13 works cited, plus titles for Gandhi, Levinas and Robinson
- Full citations for Weil, Warner, Riddle, Conrad and Hafen

> The margin notes (Conrad on 3, Riddle on 4, Weil on 7, Hafen on 8, Warner on 9) are placed where they seemed to fit.
> To move one, cut its `{ who: ..., note: ... }` line and paste it into another object's `also: [ ]` list.

## Publishing on GitHub Pages

1. Create a new **public** repository on github.com (for example `what-i-carry`).
2. On the repo page, click **Add file → Upload files** and drag in everything in this folder (`index.html`, `essay.html`, `content.js`, `README.md`, and the `css`, `js` and `images` folders). Skip the hidden `.claude` folder. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, and click **Save**.
4. Wait a minute or two, then refresh. The address appears at the top of that page: `https://YOUR-USERNAME.github.io/what-i-carry/`.
5. To update the text later, open `content.js` on GitHub, click the pencil icon, edit, and commit. The site updates within a couple of minutes.

The essay page lives at `.../what-i-carry/essay.html`. That's the link to give your professor if they want the plain, printable version.
