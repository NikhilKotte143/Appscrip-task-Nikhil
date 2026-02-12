import Link from 'next/link';
import { useState } from 'react';

/* ── SVG Icons ── */
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const WishlistIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const BagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ChevronIcon = () => (
  <svg className="header__lang-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="2 4 6 8 10 4" />
  </svg>
);

const LogoIcon = () => (
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="22" cy="22" r="18" />
    <line x1="22" y1="4" x2="22" y2="40" />
    <line x1="4" y1="22" x2="40" y2="22" />
    <line x1="9.37" y1="9.37" x2="34.63" y2="34.63" />
    <line x1="34.63" y1="9.37" x2="9.37" y2="34.63" />
  </svg>
);

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Skills', href: '/skills' },
  { label: 'Stories', href: '/stories' },
  { label: 'About', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Header() {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="header" role="banner">
      <div className="header__top">
        {/* Left: logo icon */}
        <div className="header__logo-icon" aria-label="mettā muse logo icon">
          <LogoIcon />
        </div>

        {/* Centre: brand name */}
        <Link href="/" className="header__brand" aria-label="mettā muse – go to homepage">
          LOGO
        </Link>

        {/* Right: action icons + language */}
        <div className="header__actions">
          <button className="header__action-btn" aria-label="Search products">
            <SearchIcon />
          </button>
          <button className="header__action-btn" aria-label="Wishlist">
            <WishlistIcon />
          </button>
          <button className="header__action-btn" aria-label="Shopping bag">
            <BagIcon />
          </button>
          <button className="header__action-btn" aria-label="Account">
            <UserIcon />
          </button>

          <button
            className="header__lang"
            aria-label="Select language: English"
            aria-expanded={langOpen}
            onClick={() => setLangOpen(!langOpen)}
          >
            ENG
            <ChevronIcon />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="header__nav" aria-label="Main navigation">
        <ul className="header__nav-list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label} className="header__nav-item">
              <Link href={href}>{label.toUpperCase()}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
