import Link from 'next/link';
import { Star, ShoppingBag } from 'lucide-react';

export function ProductCard({ product, onAddToCart }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} className="product-thumb-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge-yellow">{product.badge}</span>}
        {discount > 0 && <span className="product-discount-pill">{discount}% OFF</span>}
        <span className="product-rating-pill">
          <Star size={11} fill="#f59e0b" color="#f59e0b" />
          {product.rating}
        </span>
        <span className="product-size-tag">{product.size}</span>
      </Link>

      <div className="product-body">
        <span className="product-cat-label">{product.categoryLabel}</span>
        <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
          <h4 className="product-title" title={product.name}>
            {product.name}
          </h4>
        </Link>
        <div className="product-meta-row">
          <span>{product.material}</span>
          <span>{product.reviews} reviews</span>
        </div>
      </div>

      <div className="product-footer">
        <div className="price-group">
          <span className="price-current">₹{product.price}</span>
          {product.originalPrice && (
            <span className="price-old">₹{product.originalPrice}</span>
          )}
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingBag size={13} />
          Add
        </button>
      </div>
    </article>
  );
}
