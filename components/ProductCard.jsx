import { useState } from 'react';
import Image from 'next/image';

const HeartIcon = ({ filled }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? '#e74c3c' : 'none'}
    stroke={filled ? '#e74c3c' : 'currentColor'}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

/**
 * ProductCard
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.title
 * @param {string} props.image   – URL from FakeStore API
 * @param {number} props.price
 * @param {string} props.category
 * @param {boolean} props.isNew
 * @param {boolean} props.outOfStock
 * @param {boolean} props.defaultWishlisted
 */
export default function ProductCard({
  id,
  title,
  image,
  price,
  category,
  isNew = false,
  outOfStock = false,
  defaultWishlisted = false,
}) {
  const [wishlisted, setWishlisted] = useState(defaultWishlisted);

  /* Truncate long titles to match the design's "..." treatment */
  const shortTitle = title.length > 28 ? title.slice(0, 28).trim() + '...' : title;

  /* SEO-friendly alt text */
  const altText = `${title} – ${category} product image`;

  return (
    <article className="product-card" aria-label={title}>
      {/* Image */}
      <div className="product-card__image-wrapper">
        <Image
          src={image}
          alt={altText}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="product-card__image"
          style={{ objectFit: 'cover' }}
        />

        {/* NEW badge */}
        {isNew && !outOfStock && (
          <span className="product-card__badge">NEW PRODUCT</span>
        )}

        {/* Out of stock overlay */}
        {outOfStock && (
          <div className="product-card__out-of-stock">
            <span>OUT OF STOCK</span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          className={`product-card__wishlist${wishlisted ? ' product-card__wishlist--active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setWishlisted(!wishlisted);
          }}
          aria-label={wishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          aria-pressed={wishlisted}
        >
          <HeartIcon filled={wishlisted} />
        </button>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <h3 className="product-card__name" title={title}>
          {shortTitle.toUpperCase()}
        </h3>
        <p className="product-card__pricing">
          <a href="/signin">Sign in</a>
          {' '}or{' '}
          <a href="/register">Create an account</a>
          {' '}to see pricing
        </p>
      </div>
    </article>
  );
}
