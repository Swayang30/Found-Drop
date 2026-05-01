# Found Drop — Landing Page

Single-page marketing site for the Found Drop vintage & antique curation brand. Built with vanilla HTML5, CSS3, and JavaScript. No frameworks, no build tools, no dependencies.

## How to run locally

**Option 1 — Open directly:**
Double-click `index.html` to open in your default browser. All HTML and CSS will render correctly. Note: some browsers block local image loading with the `file://` protocol; if images don't appear, use Option 2.

**Option 2 — Local server (recommended for images):**
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

---

## Swapping in client images

Drop your final image files into the `/images/` folder, using exactly these filenames:

| Filename | Used in | Required dimensions | Max file size |
|---|---|---|---|
| `hero-console.jpg` | Hero band | 1920 × 800 px | 250 KB |
| `curated-still-life.jpg` | Curated with Intention | 1200 × 900 px | 180 KB |
| `sourced-tracy.jpg` | Sourced by Tracy | 1200 × 900 px | 180 KB |
| `styled-living-room.jpg` | How We Style | 1200 × 900 px | 180 KB |
| `product-jar.jpg` | Product card | 800 × 800 px (square) | 180 KB |
| `footer-cta.jpg` | Footer CTA band | 1920 × 800 px | 250 KB |

Save all images as JPEG, sRGB color space, quality 80–85. Use an optimizer such as [Squoosh](https://squoosh.app) before delivery.

---

## Where to edit copy

Every section in `index.html` is preceded by a comment:

```html
<!-- Section: Hero -->
<!-- Section: Curated with Intention -->
<!-- Section: Sourced by Tracy -->
<!-- Section: Vintage vs Antique -->
<!-- Section: How We Style -->
<!-- Section: Product Card -->
<!-- Section: Footer CTA -->
```

Edit the text inside those sections directly. Headings are `<h1>` / `<h2>` elements; body copy is inside `<p>` tags.

---

## Where to edit colors

Open `styles.css`. All brand colors are defined at the very top of the file inside the `:root` block:

```css
:root {
  --cream: #F2EDE4;
  --cream-soft: #EDE6DA;
  --walnut-dark: #2B221B;
  /* ... */
}
```

Changing a value here updates it everywhere on the page.

---

## Where to wire up buttons

Open `script.js`. The three `TODO:` comments mark where real behavior should be connected:

- **Add to Cart** — wire to your cart/checkout endpoint
- **Join Waitlist** — open a modal or submit an email form
- **Explore Found Drops** — navigate to `/collections/found-drops`

Each button carries a `data-action` attribute in the HTML (`add-to-cart`, `join-waitlist`, `explore-drops`) so JavaScript stays decoupled from CSS class names.

---

## File structure

```
found-drop-landing/
├── index.html       ← All page markup, sectioned with comments
├── styles.css       ← Design tokens, base styles, sections, responsive
├── script.js        ← IntersectionObserver animations + button stubs
├── images/          ← Drop client images here (see table above)
└── README.md
```
