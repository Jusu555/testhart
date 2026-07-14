# a small gift

A scroll-through gift site: a gift box that opens, flowers that pop out and
bloom into a wreath, a photo grid, a letter, falling petals, and a closing
line. Plain HTML/CSS/JS — no build step, no dependencies — built to host
free on GitHub Pages and send as a link.

```
digital-gift/
├─ index.html              the page — you shouldn't need to touch this
├─ css/style.css           all styling
├─ js/
│  ├─ config.js            ← the file you actually edit
│  └─ script.js            the engine — animations, layout, interactions
├─ assets/                 put your photos here
├─ favicon.svg             browser tab icon
├─ apple-touch-icon.png    home-screen icon (iOS)
├─ og-image.png            the image shown when the link is shared
└─ .github/workflows/deploy.yml   auto-deploys to Pages on every push
```

## 1. Customize it

Everything you'd want to change lives in **`js/config.js`**: the name, the
lines, and the letter paragraphs. Nothing else needs editing for text
changes.

**Photos:** drop your images into `assets/` (e.g. `photo-1.jpg`), then in
`js/config.js` set `src: "assets/photo-1.jpg"` for each entry in `photos`.
Until a `src` is set, that slot shows a placeholder naming the exact
filename it's expecting.

**Link preview card:** when you share the URL in a text or DM, apps like
iMessage/WhatsApp/Instagram read three tags at the top of `index.html`
(`og:title`, `og:description`, `og:image`) to build the preview — they
can't run JavaScript, so they don't see `config.js`. If you change the
name or theme, update those three lines too.

## 2. Preview it locally

Because the page now loads separate CSS/JS files, opening `index.html`
directly (double-click) may be blocked by the browser's local-file
security rules. Instead, run this in the project folder:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## 3. Put it on GitHub Pages (free hosting)

**No command line needed:**
1. Go to [github.com/new](https://github.com/new), name the repo (e.g.
   `for-alex`), keep it **Public**, and click **Create repository**.
2. Click **uploading an existing file**, drag in *everything* in this
   folder — including the `css`, `js`, `assets`, and `.github` folders —
   then **Commit changes**.
   (Drag-and-drop preserves folder structure as long as you drag the
   folders themselves, not just files out of them.)
3. Go to the repo's **Settings → Pages**. Under "Build and deployment",
   set **Source** to **GitHub Actions**. That's it — the workflow in
   this repo (`.github/workflows/deploy.yml`) takes it from there.
4. Check the **Actions** tab for progress. Once it's green, your link is:
   `https://YOUR-USERNAME.github.io/for-alex/`

From now on, any time you push a change, it redeploys automatically —
no need to repeat step 3.

**With git, if you already have it installed:**
```bash
git init
git add .
git commit -m "for you"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/for-alex.git
git push -u origin main
```
Then enable Pages the same way as step 3 above (once, the first time).

## Notes

- Everything runs client-side — nothing is uploaded anywhere except what
  you put in the repo, and the repo is public by default on GitHub Pages
  (don't add anything you wouldn't want publicly visible at that URL).
- Respects `prefers-reduced-motion` and is keyboard-accessible.
- Works on both mobile and desktop; it was designed mobile-first since
  that's how it'll most likely be opened.
