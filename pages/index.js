import Head from 'next/head';
import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';

/* ── Sort Options ── */
const SORT_OPTIONS = [
  { value: 'recommended', label: 'RECOMMENDED' },
  { value: 'newest', label: 'NEWEST FIRST' },
  { value: 'popular', label: 'POPULAR' },
  { value: 'price-asc', label: 'PRICE: LOW TO HIGH' },
  { value: 'price-desc', label: 'PRICE: HIGH TO LOW' },
];

/* ── Sort products in-place ── */
function sortProducts(products, sortKey) {
  const sorted = [...products];
  switch (sortKey) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.sort((a, b) => b.id - a.id);
    case 'popular':
      return sorted.sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0));
    default:
      return sorted; // recommended = original API order
  }
}

const ChevronDown = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 14, height: 14 }}>
    <polyline points="4 6 8 10 12 6" />
  </svg>
);

const ChevronLeft = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 14, height: 14 }}>
    <polyline points="10 4 6 8 10 12" />
  </svg>
);

/**
 * ProductListingPage
 * Products are fetched on the server via getServerSideProps (SSR).
 */
export default function ProductListingPage({ products, totalItems }) {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [sortKey, setSortKey] = useState('recommended');
  const [sortOpen, setSortOpen] = useState(false);

  const displayedProducts = sortProducts(products, sortKey);
  const currentSortLabel = SORT_OPTIONS.find((o) => o.value === sortKey)?.label ?? 'RECOMMENDED';

  /* ── JSON-LD for ItemList (product schema) ── */
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Discover Our Products',
    numberOfItems: totalItems,
    itemListElement: displayedProducts.slice(0, 10).map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.title,
        image: p.image,
        url: `https://appscrip-task-mettamuse.netlify.app/product/${p.id}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: p.price,
        },
      },
    })),
  };

  return (
    <>
      <Head>
        {/* ── SEO: Title & Description ── */}
        <title>Discover Our Products | mettā muse – Handcrafted Fashion & Accessories</title>
        <meta
          name="description"
          content="Explore mettā muse's curated collection of handcrafted fashion, accessories and artisan products. Discover unique pieces made with love and shipped worldwide."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://appscrip-task-mettamuse.netlify.app" />

        {/* ── Open Graph ── */}
        <meta property="og:title" content="Discover Our Products | mettā muse" />
        <meta
          property="og:description"
          content="Explore mettā muse's curated collection of handcrafted fashion, accessories and artisan products."
        />
        <meta property="og:url" content="https://appscrip-task-mettamuse.netlify.app" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Discover Our Products | mettā muse" />
        <meta
          name="twitter:description"
          content="Explore mettā muse's curated collection of handcrafted fashion, accessories and artisan products."
        />

        {/* ── Schema: ItemList ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      </Head>

      {/* Skip to main content for accessibility */}
      <a href="#main-content" className="sr-only" style={{ position: 'absolute' }}>
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        {/* ── Hero ── */}
        <section className="hero" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="hero__title">
            DISCOVER OUR PRODUCTS
          </h1>
          <p className="hero__description">
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor
            integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </section>

        {/* ── PLP Body ── */}
        <div className="plp">
          {/* Toolbar */}
          <div className="plp__toolbar">
            <div className="plp__toolbar-left">
              <span className="plp__count" aria-live="polite">
                {totalItems.toLocaleString()} ITEMS
              </span>

              <button
                className="plp__filter-toggle"
                onClick={() => setSidebarVisible(!sidebarVisible)}
                aria-expanded={sidebarVisible}
                aria-controls="sidebar"
              >
                <ChevronLeft />
                {sidebarVisible ? 'HIDE FILTER' : 'SHOW FILTER'}
              </button>
            </div>

            {/* Sort Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                className="plp__sort"
                onClick={() => setSortOpen(!sortOpen)}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                aria-label={`Sort by: ${currentSortLabel}`}
              >
                {currentSortLabel}
                <ChevronDown />
              </button>

              {sortOpen && (
                <ul
                  role="listbox"
                  aria-label="Sort options"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '100%',
                    marginTop: 4,
                    background: '#fff',
                    border: '1px solid #e0e0e0',
                    minWidth: 220,
                    zIndex: 50,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                  }}
                >
                  {SORT_OPTIONS.map((option) => (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={sortKey === option.value}
                      onClick={() => {
                        setSortKey(option.value);
                        setSortOpen(false);
                      }}
                      style={{
                        padding: '12px 20px',
                        fontSize: '0.78rem',
                        letterSpacing: '0.08em',
                        cursor: 'pointer',
                        fontWeight: sortKey === option.value ? 600 : 400,
                        background: sortKey === option.value ? '#f8f8f8' : 'transparent',
                      }}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Sidebar + Grid */}
          <div className="plp__body">
            <Sidebar id="sidebar" isVisible={sidebarVisible} />
            <ProductGrid
              products={displayedProducts}
              loading={false}
              fullWidth={!sidebarVisible}
            />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

/**
 * getServerSideProps – SSR
 * Fetches all products from FakeStore API on every request.
 * This enables SSR so the page is pre-rendered with real data on the server.
 */
export async function getServerSideProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products');

    if (!res.ok) {
      throw new Error(`FakeStore API error: ${res.status}`);
    }

    const products = await res.json();

    return {
      props: {
        products,
        totalItems: 3425, // design shows 3425 items; API only returns 20
      },
    };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return {
      props: {
        products: [],
        totalItems: 0,
      },
    };
  }
}
