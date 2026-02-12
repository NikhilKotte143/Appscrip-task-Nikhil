import { useState } from 'react';
import Link from 'next/link';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const BRAND_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Stories', href: '/stories' },
  { label: 'Artisans', href: '/artisans' },
  { label: 'Boutiques', href: '/boutiques' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'EU Compliances Docs', href: '/compliance' },
];

const QUICK_LINKS = [
  { label: 'Orders & Shipping', href: '/orders' },
  { label: 'Join/Login as a Seller', href: '/seller' },
  { label: 'Payment & Pricing', href: '/payment' },
  { label: 'Return & Refunds', href: '/returns' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

const PAYMENT_METHODS = [
  'G Pay',
  'Mastercard',
  'PayPal',
  'AMEX',
  'Apple Pay',
  'ShopPay',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      {/* Newsletter + Contact */}
      <div className="footer__newsletter">
        <div className="footer__newsletter-left">
          <h2 className="footer__newsletter-title">BE THE FIRST TO KNOW</h2>
          <p className="footer__newsletter-sub">Sign up for updates from mettā muse.</p>

          {subscribed ? (
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
              ✓ Thanks for subscribing!
            </p>
          ) : (
            <form className="footer__newsletter-form" onSubmit={handleSubscribe} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Enter your email address
              </label>
              <input
                id="newsletter-email"
                className="footer__newsletter-input"
                type="email"
                placeholder="Enter your e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="footer__newsletter-btn"
                aria-label="Subscribe to newsletter"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>

        <div className="footer__contact">
          <h2 className="footer__contact-title">CONTACT US</h2>
          <p className="footer__contact-info">+44 221 133 5360</p>
          <p className="footer__contact-info">customercare@mettamuse.com</p>

          <div className="footer__currency">
            <h3 className="footer__currency-title">CURRENCY</h3>
            <div className="footer__currency-display">
              {/* US flag represented as text emoji for zero-dependency */}
              <span aria-hidden="true" style={{ fontSize: '1.3rem' }}>🇺🇸</span>
              <span>• USD</span>
            </div>
            <p className="footer__currency-note">
              Transactions will be completed in Euros and a currency reference is available on hover.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom: brand links / quick links / social + payments */}
      <div className="footer__bottom">
        {/* Brand links */}
        <nav aria-label="Brand links">
          <p className="footer__brand-title">mettā muse</p>
          <ul className="footer__links-list">
            {BRAND_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <p className="footer__links-title">QUICK LINKS</p>
          <ul className="footer__links-list">
            {QUICK_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social + Payments */}
        <div>
          <p className="footer__social-title">FOLLOW US</p>
          <div className="footer__social-icons">
            <a
              href="https://instagram.com"
              className="footer__social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow mettā muse on Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://linkedin.com"
              className="footer__social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow mettā muse on LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>

          <p className="footer__accepts-title">mettā muse ACCEPTS</p>
          <div className="footer__payment-icons" aria-label="Accepted payment methods">
            {PAYMENT_METHODS.map((method) => (
              <span key={method} className="payment-badge" aria-label={method}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
