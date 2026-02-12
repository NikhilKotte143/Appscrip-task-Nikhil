import ProductCard from './ProductCard';

/* Skeleton placeholder shown while products load */
function SkeletonCard() {
  return (
    <div className="product-card" aria-hidden="true">
      <div className="product-card__image-wrapper skeleton skeleton-card__image" />
      <div className="skeleton-card__title skeleton" />
      <div className="skeleton-card__price skeleton" />
    </div>
  );
}

/**
 * ProductGrid
 * @param {Object[]} products  – array of product objects from FakeStore API
 * @param {boolean}  loading   – show skeleton cards while fetching
 * @param {boolean}  fullWidth – no sidebar, grid takes full width
 */
export default function ProductGrid({ products, loading, fullWidth }) {
  return (
    <section
      className={`product-grid-wrapper${fullWidth ? ' product-grid-wrapper--full' : ''}`}
      aria-label="Product listing"
    >
      <div className="product-grid">
        {loading
          ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
          : products.map((product, index) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                image={product.image}
                price={product.price}
                category={product.category}
                isNew={index % 5 === 0}          /* first of every 5 gets "NEW PRODUCT" badge */
                outOfStock={index % 7 === 1}     /* every 7th card is out of stock            */
                defaultWishlisted={index % 9 === 2} /* every 9th is pre-wishlisted            */
              />
            ))}
      </div>
    </section>
  );
}
