# Appscrip-task-[Your Name]

A **Product Listing Page (PLP)** built for the Appscrip frontend assignment.

> Live URL: https://appscrip-task-mettamuse.netlify.app  
> Repo: https://github.com/[your-github]/Appscrip-task-[your-name]

---

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | **Next.js 14** (Pages Router) | SSR out of the box, file-based routing, built-in image optimisation |
| Language | **JavaScript (JSX)** | Assignment requirement |
| Styling | **Plain CSS** (globals.css) | Assignment explicitly forbids Bootstrap / Tailwind |
| Data | **FakeStore API** (`https://fakestoreapi.com/products`) | Assignment recommendation |
| Hosting | **Netlify** + `@netlify/plugin-nextjs` | Assignment requirement |

---

## Features

- ✅ **Server-Side Rendering (SSR)** – `getServerSideProps` fetches products on every request
- ✅ **Responsive** – Mobile (1-col), Tablet (2-col), Desktop (3-col)
- ✅ **Sidebar filters** – Collapsible filter groups (Customisable, Ideal For, Occasion, Work, Fabric…)
- ✅ **Hide / Show Filter** toggle that slides the sidebar
- ✅ **Sort dropdown** – Recommended / Newest / Popular / Price ascending & descending
- ✅ **Wishlist** toggle on each product card (heart icon)
- ✅ **NEW PRODUCT** badge and **OUT OF STOCK** overlay states
- ✅ **Skeleton loading** cards while fetching
- ✅ **Dark Footer** – newsletter signup, contact info, currency, social links, payment badges
- ✅ **SEO** – page `<title>`, `<meta name="description">`, canonical, Open Graph, Twitter Card
- ✅ **H1 / H2** hierarchy correctly set
- ✅ **Schema.org JSON-LD** – `Organization` in `_document.js`, `ItemList` in `index.js`
- ✅ **Image alt text** – descriptive, SEO-friendly
- ✅ **Accessibility** – ARIA labels, roles, skip-to-content link, keyboard navigation
- ✅ **Minimal DOM** – semantic HTML5, no unnecessary wrapper divs
- ✅ **Zero extra JS packages** – only `next`, `react`, `react-dom`

---

## Project Structure

```
appscrip-task-[name]/
├── components/
│   ├── Header.jsx        # Sticky header with nav, search, wishlist, bag, lang
│   ├── Sidebar.jsx       # Collapsible filter panel
│   ├── ProductCard.jsx   # Single product card with image, badge, wishlist
│   ├── ProductGrid.jsx   # Grid wrapper + skeleton loading
│   └── Footer.jsx        # Dark footer with newsletter + links
├── pages/
│   ├── _app.js           # Global CSS import
│   ├── _document.js      # Custom <head>: fonts, org schema
│   └── index.js          # PLP page + getServerSideProps (SSR)
├── styles/
│   └── globals.css       # All styles using CSS variables, no framework
├── public/               # Static assets
├── next.config.js        # Image domains config
├── netlify.toml          # Netlify build config
└── package.json
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/[your-github]/Appscrip-task-[your-name].git
cd Appscrip-task-[your-name]

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
# → http://localhost:3000

# 4. Production build
npm run build
npm start
```

---

## Deployment on Netlify

1. Push code to GitHub repo named `Appscrip-task-[candidate name]`
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import from Git**
3. Select your repo
4. Build settings are auto-detected from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Click **Deploy site**

> The `@netlify/plugin-nextjs` plugin (listed in `netlify.toml`) handles SSR functions automatically.

---

## SSR Explanation

The page uses **`getServerSideProps`** in `pages/index.js`:

```js
export async function getServerSideProps() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();
  return { props: { products, totalItems: 3425 } };
}
```

On every request, Next.js:
1. Runs this function **on the server** (not in the browser)
2. Fetches products from FakeStore API
3. Pre-renders the full HTML with product data
4. Sends the complete HTML to the browser → **better SEO & faster FCP**

---

## SEO Checklist

| Requirement | Implementation |
|-------------|----------------|
| Page title | `<title>Discover Our Products \| mettā muse…</title>` |
| Meta description | `<meta name="description" …>` in `<Head>` |
| H1 | `"DISCOVER OUR PRODUCTS"` hero heading |
| H2 | Footer section headings (BE THE FIRST TO KNOW, CONTACT US) |
| Schema | `Organization` (global) + `ItemList` (per-page) JSON-LD |
| Alt text | `"${title} – ${category} product image"` on every image |
| Image names | Next.js Image serves optimised WebP/AVIF from API |
| Canonical | `<link rel="canonical" …>` |
| Open Graph | `og:title`, `og:description`, `og:image`, `og:type` |
| Twitter Card | `twitter:card`, `twitter:title`, `twitter:description` |

---

## Assumptions & Notes

- FakeStore API returns only 20 products; the design shows "3425 ITEMS" which is a static figure from the Figma mock.
- Product images are served via `next/image` with `fill` layout for optimal performance.
- The "Sign in or Create an account to see pricing" text matches the Figma design.
- Currency is displayed as USD with a flag emoji (no external icon library used).
- Payment badges are text-based to avoid importing SVG icon packs.
