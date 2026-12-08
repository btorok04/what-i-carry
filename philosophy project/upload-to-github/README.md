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

## Still to do

Nothing is marked TODO. Optional: add your photo as `images/schafler.jpg`.

## Publishing on GitHub Pages

1. Create a new **public** repository on github.com (for example `what-i-carry`).
2. On the repo page, click **Add file → Upload files** and drag in everything in this folder (`index.html`, `essay.html`, `content.js`, `README.md`, and the `css`, `js` and `images` folders). Skip the hidden `.claude` folder. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, and click **Save**.
4. Wait a minute or two, then refresh. The address appears at the top of that page: `https://YOUR-USERNAME.github.io/what-i-carry/`.
5. To update the text later, open `content.js` on GitHub, click the pencil icon, edit, and commit. The site updates within a couple of minutes.

The essay page lives at `.../what-i-carry/essay.html`. That's the link to give your professor if they want the plain, printable version.
