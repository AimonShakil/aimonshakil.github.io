<h1 align="center">
  aimon.dev - v1
</h1>
<p align="center">
  The first iteration of my personal portfolio, built with pure HTML5, CSS3 and Vanilla JavaScript. No frameworks, no build step.
</p>

## ✨ features

- Interactive ASCII portrait that reacts to mouse and touch
- Typed "hi, aimon here." intro
- Fade-in sections on scroll
- Tabbed experience timeline
- Featured-projects carousel (swipe, arrow keys, autoplay)
- Fully responsive down to 375px

## 🛠 set-up

1. Clone the repository

   ```sh
   git clone https://github.com/AimonShakil/aimonshakil.github.io.git
   cd aimonshakil.github.io
   ```

2. Start a local server (the ASCII portrait needs one, since browsers block reading image pixels from a double-clicked file)

   ```sh
   npm run dev
   ```

   No dependencies to install. If you don't have Node, `python -m http.server 3000` works too.

3. Open `http://localhost:3000` in your browser

## 🚀 deploy

No build needed. Upload the root folder (`index.html`, `styles.css`, `script.js`, `assets/`) to GitHub Pages, Netlify or Vercel.

The site address is set in three `<meta>`/`<link>` tags near the top of `index.html` (canonical, `og:url`, `og:image`). It currently points to `https://aimonshakil.github.io/`; update those three URLs if you deploy somewhere else so link previews show the right image.

## 🖼 images

`assets/` holds the optimized WebP images the site loads. The full-size originals live in `assets-src/` and don't need to be deployed. If you replace a photo, export a WebP at roughly the same size (about 600×800 for the about photo, 1376×768 for project images) so the page stays fast.

## 🎨 color codes

| Color          | Hex                                                                      |
| -------------- | ------------------------------------------------------------------------ |
| Navy           | ![#0a192f](https://placehold.co/15x15/0a192f/0a192f.png) `#0a192f`       |
| Light Navy     | ![#112240](https://placehold.co/15x15/112240/112240.png) `#112240`       |
| Lightest Navy  | ![#233554](https://placehold.co/15x15/233554/233554.png) `#233554`       |
| Slate          | ![#8892b0](https://placehold.co/15x15/8892b0/8892b0.png) `#8892b0`       |
| Light Slate    | ![#a8b2d1](https://placehold.co/15x15/a8b2d1/a8b2d1.png) `#a8b2d1`       |
| Lightest Slate | ![#ccd6f6](https://placehold.co/15x15/ccd6f6/ccd6f6.png) `#ccd6f6`       |
| White          | ![#e6f1ff](https://placehold.co/15x15/e6f1ff/e6f1ff.png) `#e6f1ff`       |
| Mint           | ![#64ffda](https://placehold.co/15x15/64ffda/64ffda.png) `#64ffda`       |
