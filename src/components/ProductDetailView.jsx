'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Leaf,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sprout,
  Star,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductCard } from './ProductCard';

export default function ProductDetailView({ product, relatedProducts }) {
  const { totalItems, setIsCartOpen, addToCart } = useCart();

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const variants = product.variants?.length
    ? product.variants
    : [{ label: product.size, price: product.price, originalPrice: product.originalPrice }];
  const colors = product.colors?.length ? product.colors : [];

  const [selectedImage, setSelectedImage] = useState(gallery[0]);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState('');
  const [couponCopied, setCouponCopied] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(true);

  const activeVariant = variants[selectedVariantIdx] || variants[0];
  const activeColor = colors[selectedColorIdx] || null;
  const currentPrice = activeVariant?.price ?? product.price;
  const currentOriginal = activeVariant?.originalPrice ?? product.originalPrice;
  const discount = currentOriginal
    ? Math.round(((currentOriginal - currentPrice) / currentOriginal) * 100)
    : 0;

  const handleVariantSelect = (idx) => {
    setSelectedVariantIdx(idx);
    const v = variants[idx];
    if (v?.image) {
      setSelectedImage(v.image);
    }
  };

  const handleAdd = () => {
    addToCart(product, {
      qty: quantity,
      variantLabel: activeVariant?.label || product.size,
      colorName: activeColor?.name || '',
      price: currentPrice,
      image: selectedImage,
    });
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeMsg('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setPincodeMsg(`Estimated delivery to ${clean} in 3–5 business days with safe foam packing.`);
  };

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText('SAVE10');
      setCouponCopied(true);
      setTimeout(() => setCouponCopied(false), 2000);
    } catch {
      setCouponCopied(true);
    }
  };

  return (
    <div>
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-track">
          <span>🚚 <strong>FREE SHIPPING</strong> ON ORDERS ABOVE ₹499</span>
          <span>🪴 <strong>CERAMIC SETS OF 3</strong> STARTING AT ₹850</span>
          <span>🛡️ <strong>30-DAY SAFE PACKAGING</strong> REPLACEMENT GUARANTEE</span>
          <span>🌿 <strong>THE MITTY</strong> · PLANTS &amp; BEAUTIFUL POTS</span>
          <span>🚚 <strong>FREE SHIPPING</strong> ON ORDERS ABOVE ₹499</span>
          <span>🪴 <strong>CERAMIC SETS OF 3</strong> STARTING AT ₹850</span>
        </div>
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="mobile-menu-btn" aria-label="Back to Store">
            <ArrowLeft size={18} />
          </Link>

          <Link href="/" className="brand">
            <img
              src="/images/the-mitty-logo.jpg"
              alt="The Mitty"
              className="brand-logo-img"
            />
          </Link>

          <div className="header-actions" style={{ marginLeft: 'auto' }}>
            <Link href="/#catalog-section" className="btn-outline-pill desktop-only-btn">
              All Planters
            </Link>
            <button
              type="button"
              className="cart-trigger"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={16} />
              <span className="cart-label">Cart</span>
              <span className="cart-count">{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container pdp-container">
        {/* Breadcrumb */}
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/#catalog-section">{product.categoryLabel}</Link>
          <span>/</span>
          <span className="pdp-breadcrumb-current">{product.name}</span>
        </nav>

        {/* 2-Column Sticky Product Section */}
        <section className="pdp-grid">
          {/* Left: Sticky Multi-Image Gallery */}
          <div className="pdp-gallery-col">
            <div className="pdp-gallery-wrap">
              {gallery.length > 1 && (
                <div className="pdp-thumbs" role="list" aria-label="Product thumbnails">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      className={`pdp-thumb-btn ${selectedImage === imgUrl ? 'active' : ''}`}
                      onClick={() => setSelectedImage(imgUrl)}
                    >
                      <img src={imgUrl} alt={`${product.name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}

              <div className="pdp-main-frame">
                <img src={selectedImage} alt={product.name} />
                {product.badge && (
                  <span className="product-badge-yellow">{product.badge}</span>
                )}
                {discount > 0 && (
                  <span className="product-discount-pill">{discount}% OFF</span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Buy Box + Key Details */}
          <div className="pdp-info-col">
            <div className="pdp-rating-row">
              <span className="pdp-rating-chip">
                <Star size={13} fill="#f59e0b" color="#f59e0b" />
                <strong>{product.rating}</strong> ({product.reviews} reviews)
              </span>
              <span className="pdp-category-pill">{product.categoryLabel}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-subtitle">{product.subtitle}</p>

            {/* Price */}
            <div className="pdp-price-box">
              <span className="pdp-price-now">₹{currentPrice}</span>
              {currentOriginal && (
                <span className="pdp-price-mrp">₹{currentOriginal}</span>
              )}
              {discount > 0 && (
                <span className="pdp-save-tag">Save {discount}%</span>
              )}
              <span className="pdp-tax-note">Inclusive of all taxes</span>
            </div>

            {/* Variants Selector */}
            <div className="pdp-option-block">
              <div className="pdp-option-label">
                Select Size / Variant: <strong>{activeVariant?.label}</strong>
              </div>
              <div className="pdp-variant-list">
                {variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    className={`pdp-variant-btn ${selectedVariantIdx === idx ? 'active' : ''}`}
                    onClick={() => handleVariantSelect(idx)}
                  >
                    <span>{v.label}</span>
                    <strong>₹{v.price}</strong>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Section */}
            {colors.length > 0 && (
              <div className="pdp-option-block">
                <div className="pdp-option-label">
                  Color: <strong>{activeColor?.name}</strong>
                </div>
                <div className="pdp-color-list">
                  {colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`pdp-color-btn ${selectedColorIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedColorIdx(idx)}
                    >
                      <span
                        className="pdp-color-swatch"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper + Add to Cart */}
            <div className="pdp-buy-row">
              <div className="pdp-qty-stepper" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-primary pdp-add-btn"
                onClick={handleAdd}
              >
                <ShoppingBag size={17} />
                Add to Cart · ₹{currentPrice * quantity}
              </button>
            </div>

            {/* Offers Box */}
            <div className="pdp-offers-card">
              <div className="pdp-offers-title">Offers for you</div>
              <div className="pdp-offer-item">
                <span>🚚 Free Pan-India Shipping on orders above ₹499</span>
              </div>
              <div className="pdp-offer-item">
                <span>🎉 Extra 10% off on orders above ₹1,499</span>
                <button type="button" className="pdp-coupon-btn" onClick={copyCoupon}>
                  <Copy size={12} />
                  {couponCopied ? 'Copied!' : 'SAVE10'}
                </button>
              </div>
            </div>

            {/* Yellow USP Badges */}
            <div className="pdp-usp-row">
              <div className="pdp-usp-pill">
                <ShieldCheck size={16} />
                <span>30-Day Safe Transit Guarantee</span>
              </div>
              <div className="pdp-usp-pill">
                <Truck size={16} />
                <span>Break-Free Cushioned Packing</span>
              </div>
            </div>

            {/* Pincode Delivery Estimate */}
            <form className="pdp-pincode-box" onSubmit={handlePincodeCheck}>
              <div className="pdp-option-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={14} color="#00b566" /> Delivery Estimate
              </div>
              <div className="pdp-pincode-row">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
                <button type="submit" className="btn-primary">
                  CHECK
                </button>
              </div>
              {pincodeMsg && <p className="pdp-pincode-msg">{pincodeMsg}</p>}
            </form>

            {/* Product Description */}
            <div className="pdp-section-card">
              <h2 className="pdp-card-heading">Product Description</h2>
              <p className="pdp-prose">{product.description}</p>
              <div style={{ marginTop: '10px' }}>
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ref-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  View original product reference <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Specifications Accordion */}
            <div className="pdp-spec-wrap">
              <button
                type="button"
                className="pdp-spec-toggle"
                onClick={() => setSpecsOpen((v) => !v)}
              >
                <span>Product Specifications</span>
                {specsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {specsOpen && (
                <div className="pdp-spec-table">
                  <div className="pdp-spec-row">
                    <span>Product Name</span>
                    <strong>{product.name}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Category</span>
                    <strong>{product.categoryLabel}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Size / Dimensions</span>
                    <strong>{product.specifications?.dimensions || product.size}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Material &amp; Finish</span>
                    <strong>{product.specifications?.finish || product.material}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Drainage</span>
                    <strong>{product.specifications?.drainage || 'Yes'}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Net Quantity</span>
                    <strong>{product.specifications?.netQuantity || '1 Unit'}</strong>
                  </div>
                  <div className="pdp-spec-row">
                    <span>Country of Origin</span>
                    <strong>{product.specifications?.origin || 'India'}</strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Key Highlights Section (Ugaoo-style dark green 2-column block) */}
        <section className="pdp-highlights-band">
          <div className="pdp-highlights-media">
            <img src={selectedImage} alt={product.name} />
          </div>
          <div className="pdp-highlights-body">
            <span className="hero-pill" style={{ background: '#f9d949', color: '#0f3a29' }}>
              <Sparkles size={13} /> Key Highlights
            </span>
            <h2 className="section-h2" style={{ color: '#ffffff', marginTop: '8px' }}>
              Why You&apos;ll Love This Planter
            </h2>
            <ul className="pdp-highlights-list">
              {(product.highlights || []).map((point) => (
                <li key={point}>
                  <span className="pdp-check-circle">
                    <Check size={14} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recommended Placement & Ideal Plant Pairings */}
        <section className="pdp-placement-section">
          <div className="section-header">
            <div>
              <h2 className="section-h2">Recommended Placement &amp; Plant Pairings</h2>
              <p className="section-subtitle">
                Where this pot shines best and which plants thrive inside it
              </p>
            </div>
          </div>

          <div className="pdp-placement-grid">
            {(product.recommendedPlacement || []).map((place) => (
              <div key={place.space} className="pdp-placement-card">
                <span className="trust-icon">
                  <Sprout size={18} />
                </span>
                <h3>{place.space}</h3>
                <p>{place.tip}</p>
              </div>
            ))}
          </div>

          {product.idealPlants?.length > 0 && (
            <div className="pdp-ideal-plants">
              <span style={{ fontWeight: 700, fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Leaf size={15} color="#00b566" /> Best Paired With:
              </span>
              {product.idealPlants.map((plant) => (
                <span key={plant} className="pdp-plant-chip">
                  {plant}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Related Products */}
        <section className="pdp-related-section">
          <div className="section-header">
            <div>
              <h2 className="section-h2">You May Also Like</h2>
              <p className="section-subtitle">
                Explore more handcrafted pots and planter sets
              </p>
            </div>
            <Link href="/#catalog-section" className="btn-outline-pill">
              View All 18 Planters
            </Link>
          </div>

          <div className="product-grid">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onAddToCart={(item) => addToCart(item)}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer (Astrikcoders branding only here) */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-logo-badge">
              <img src="/images/the-mitty-logo.jpg" alt="The Mitty by Astrikcoders" />
            </div>
            <p className="footer-muted">
              Plants &amp; Beautiful Pots by Astrikcoders. Thoughtfully curated ceramic,
              garden, and balcony planters delivered safely across India.
            </p>
          </div>
          <div>
            <h3 className="footer-h3">Explore</h3>
            <ul className="footer-links">
              <li><Link href="/" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>Home</Link></li>
              <li><Link href="/#categories-section" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>Shop by Category</Link></li>
              <li><Link href="/#catalog-section" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>All 18 Planters</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-h3">Support</h3>
            <p className="footer-muted">
              The Mitty by Astrikcoders
              <br />
              Email: hello@themitty.astrikcoders.com
              <br />
              30-Day Safe Transit Guarantee
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The mittyby Astrikcoders. All rights reserved.</span>
          <span>Terms &amp; Conditions • Shipping Policy • Privacy Policy</span>
        </div>
      </footer>
    </div>
  );
}
