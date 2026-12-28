'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  Search,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Sparkles,
  Leaf,
  Sprout,
  X,
  Star,
  ExternalLink,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Check,
  Minus,
  MessageCircle,
  ArrowRight,
  User,
  Instagram,
  Facebook,
  Youtube,
  BadgeCheck,
  Menu,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from './ProductCard';

const CART_STORAGE_KEY = 'the_mitty_cart_v1';

const HERO_SLIDES = [
  {
    pill: 'Curated Indoor & Balcony Collection',
    title: 'Bring Home ',
    highlight: 'Living Greens',
    titleEnd: ' & Artisanal Pots',
    desc: 'Shop sculptural ceramic planters, matching 3-piece sets with drain trays, balcony hook pots, and elevated metal stands — thoughtfully curated at The Mitty.',
    ctaLabel: 'Explore Categories',
    ctaTarget: 'categories-section',
    secondaryLabel: 'View All 18 Planters',
    secondaryTarget: 'catalog-section',
    image: '/images/hero-banner.jpg',
    alt: 'Sunlit indoor plants in artisanal ceramic pots',
  },
  {
    pill: 'Best-Value 3-Piece Ceramic Sets',
    title: 'Coordinated ',
    highlight: 'Set of 3 Pots',
    titleEnd: ' @ ₹850 Only',
    desc: 'Upgrade your living room and balcony with Sunflower, GardenZeek, and Embossed ceramic planter sets — complete with matching saucers and drain trays.',
    ctaLabel: 'Shop Planter Sets',
    ctaCategory: 'ceramic-sets',
    secondaryLabel: 'Browse All Ceramic',
    secondaryCategory: 'ceramic-planters',
    image: '/images/products/pot-16.webp',
    alt: 'Beautiful Sunflower Ceramic Planter Pots Set of 3',
  },
  {
    pill: 'Balcony & Living Corner Favorites',
    title: 'Elevated ',
    highlight: 'Metal Stands',
    titleEnd: ' & Hook Planters',
    desc: 'Frame your sofa corners with sleek powder-coated metal stands or turn balcony railings into vertical gardens with 11.5" hook planters.',
    ctaLabel: 'Shop Metal & Hanging',
    ctaCategory: 'hanging-metal-combos',
    secondaryLabel: 'Shop Garden Pots',
    secondaryCategory: 'garden-pots',
    image: '/images/products/pot-14.jpeg',
    alt: 'Metal pot with stand for modern interiors',
  },
];

const QUICK_CIRCLE_CATEGORIES = [
  { id: 'all', label: 'All Planters', img: '/images/products/pot-11.jpeg' },
  { id: 'ceramic-planters', label: 'Ceramic Pots', img: '/images/products/pot-10.jpeg' },
  { id: 'ceramic-sets', label: 'Set of 3 Pots', img: '/images/products/pot-16.webp' },
  { id: 'garden-pots', label: 'Garden Pots', img: '/images/products/pot-02.jpeg' },
  { id: 'hanging-metal-combos', label: 'Metal & Stand', img: '/images/products/pot-14.jpeg' },
  { id: 'hanging-metal-combos', label: 'Railing Hooks', img: '/images/products/pot-07.jpeg' },
  { id: 'ceramic-planters', label: 'Succulent Minis', img: '/images/products/pot-15.jpeg' },
  { id: 'hanging-metal-combos', label: 'Nursery Combos', img: '/images/products/pot-09.jpeg' },
];

const COMBO_OFFERS = [
  {
    title: 'Sunflower Ceramic Trio',
    pill: 'SET OF 3 @ ₹850',
    category: 'ceramic-sets',
    image: '/images/products/pot-16.webp',
  },
  {
    title: 'Textured Ceramic + Saucers',
    pill: 'SET OF 3 @ ₹850',
    category: 'ceramic-sets',
    image: '/images/products/pot-17.webp',
  },
  {
    title: '31 Pcs Nursery Pot Combo',
    pill: '31 PCS @ ₹240',
    category: 'hanging-metal-combos',
    image: '/images/products/pot-09.jpeg',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'Curated Artisanal Designs',
    desc: 'Hand-picked ceramic, sculpted, and UV-stabilized pots sized from 4" to 20".',
    image: '/images/products/pot-13.jpeg',
  },
  {
    step: 'Step 02',
    title: '3-Point Quality Check',
    desc: 'Every glaze, drainage hole, and saucer tray is inspected before dispatch.',
    image: '/images/products/pot-18.webp',
  },
  {
    step: 'Step 03',
    title: 'Break-Free Cushioning',
    desc: 'Multi-layer shock-proof wrapping keeps delicate ceramic planters safe in transit.',
    image: '/images/products/pot-11.jpeg',
  },
  {
    step: 'Step 04',
    title: 'Arrives Ready to Plant',
    desc: 'Unbox, pot your favorite greens, and style your home or balcony instantly.',
    image: '/images/hero-banner.jpg',
  },
];

const COMPARISON_ROWS = [
  { feature: 'Kiln-Fired Ceramic Glaze', local: 'Inconsistent', mitty: 'Verified Finish', others: 'Mixed' },
  { feature: 'Matching Saucers & Drain Trays', local: 'Sold Separately', mitty: 'Included on Sets', others: 'Rare' },
  { feature: 'Break-Free Transit Packaging', local: 'Basic Wrap', mitty: 'Multi-Layer Safe', others: 'Standard' },
  { feature: 'Sizes from 4" Mini to 20" XL', local: 'Limited Stock', mitty: 'Full Range', others: 'Partial' },
  { feature: '3-Piece & 31-Piece Value Combos', local: 'No Combos', mitty: 'Curated Bundles', others: 'Limited' },
  { feature: 'Replacement Guarantee', local: 'No Guarantee', mitty: '30-Day Support', others: 'Partial' },
];

const TESTIMONIALS = [
  {
    quote: '"The Sunflower Set of 3 arrived in thick bubble-wrap without a single scratch. Looks stunning on my balcony!"',
    name: 'Ananya Sharma',
    city: 'Bengaluru',
    initials: 'AS',
    tone: 'pink',
  },
  {
    quote: '"Loved the Metal pot with stand and the 10-inch Rapa Nui Face Pot. Exactly as shown in the photos."',
    name: 'Rohan Kulkarni',
    city: 'Pune',
    initials: 'RK',
    tone: 'beige',
  },
  {
    quote: '"Ordered the 31-piece nursery pot combo and Scovpa 4-inch pots for propagating pothos. Super sturdy!"',
    name: 'Meera Nair',
    city: 'Kochi',
    initials: 'MN',
    tone: 'pink',
  },
  {
    quote: '"The White Fluted Succulent Planter with saucer is my favorite desk upgrade. Clean drainage and classy matte finish."',
    name: 'Vikram Mehta',
    city: 'Delhi NCR',
    initials: 'VM',
    tone: 'beige',
  },
];

const CARE_GUIDES = [
  {
    title: 'How to Pick the Right Pot Size (4" to 20")',
    excerpt: 'Match root-ball depth and growth rate to 4" starter pots, 9"–10" indoor planters, or 20" statement tubs.',
    image: '/images/products/pot-04.jpeg',
  },
  {
    title: 'Ceramic vs Polymer Pots for Indian Balconies',
    excerpt: 'When to choose breathable glazed ceramic for living rooms and UV-safe polymer for sunny terraces.',
    image: '/images/products/pot-02.jpeg',
  },
  {
    title: 'Why Drain Trays & Saucers Prevent Root Rot',
    excerpt: 'Keep wooden shelves spotless while letting excess water escape cleanly after every watering cycle.',
    image: '/images/products/pot-15.jpeg',
  },
  {
    title: 'Styling Vertical Railing Hook Planters',
    excerpt: 'Maximize compact apartment balconies using 11.5" hook pots and trailing indoor-outdoor greens.',
    image: '/images/products/pot-07.jpeg',
  },
];

export default function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [heroIndex, setHeroIndex] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setCart(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!cartLoaded) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, cartLoaded]);

  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const groupedByCategory = useMemo(() => {
    if (selectedCategory !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === selectedCategory);
      return cat ? [{ category: cat, items: filteredProducts }] : [];
    }
    return categoryCards
      .map((cat) => ({
        category: cat,
        items: filteredProducts.filter((p) => p.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, filteredProducts, categoryCards]);

  const addToCart = (product) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -115 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setIsMobileMenuOpen(false);
    scrollToSection('catalog-section');
  };

  const activeSlide = HERO_SLIDES[heroIndex];

  return (
    <div>
      {/* Scrolling Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-track">
          <span>🚚 <strong>FREE SHIPPING</strong> ON ORDERS ABOVE ₹499</span>
          <span>🪴 <strong>CERAMIC SETS OF 3</strong> STARTING AT ₹850</span>
          <span>🛡️ <strong>30-DAY SAFE PACKAGING</strong> REPLACEMENT GUARANTEE</span>
          <span>🌿 <strong>THE MITTY</strong> · PLANTS &amp; BEAUTIFUL POTS</span>
          <span>🚚 <strong>FREE SHIPPING</strong> ON ORDERS ABOVE ₹499</span>
          <span>🪴 <strong>CERAMIC SETS OF 3</strong> STARTING AT ₹850</span>
          <span>🛡️ <strong>30-DAY SAFE PACKAGING</strong> REPLACEMENT GUARANTEE</span>
        </div>
      </div>

      {/* Two-Row Desktop / Single-Row Mobile Sticky Header */}
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <a href="#top" className="brand">
            <img
              src="/images/the-mitty-logo.jpg"
              alt="The Mitty"
              className="brand-logo-img"
            />
          </a>

          <div className="search-box desktop-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search ceramic pots, 3-piece sets, metal stands, nursery combos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn-outline mobile-search-toggle"
              onClick={() => setIsMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              className="icon-btn-outline desktop-only-btn"
              onClick={() => scrollToSection('guides-section')}
              aria-label="Care Guides & Account"
              title="Plant & Pot Care Guides"
            >
              <User size={16} />
            </button>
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

        {isMobileSearchOpen && (
          <div className="mobile-search-bar">
            <div className="search-box" style={{ maxWidth: '100%' }}>
              <Search size={15} className="search-icon" />
              <input
                type="text"
                placeholder="Search ceramic pots, sets, metal stands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Row 2: Horizontal Category Navigation */}
        <nav className="header-nav-row" aria-label="Primary categories">
          <div className="header-nav-inner">
            <button
              type="button"
              className={`nav-link-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('all')}
            >
              All Planters
            </button>
            <button
              type="button"
              className={`nav-link-btn ${selectedCategory === 'ceramic-planters' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('ceramic-planters')}
            >
              Ceramic Planters
            </button>
            <button
              type="button"
              className={`nav-link-btn ${selectedCategory === 'ceramic-sets' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('ceramic-sets')}
            >
              Planter Sets
            </button>
            <button
              type="button"
              className={`nav-link-btn ${selectedCategory === 'garden-pots' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('garden-pots')}
            >
              Garden Pots
            </button>
            <button
              type="button"
              className={`nav-link-btn ${selectedCategory === 'hanging-metal-combos' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('hanging-metal-combos')}
            >
              Metal &amp; Hanging
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => scrollToSection('combos-section')}
            >
              Combos
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => scrollToSection('guides-section')}
            >
              Care Guides
            </button>
          </div>
        </nav>
      </header>

      <main id="top" className="container">
        {/* Interactive Multi-Slide Hero Carousel */}
        <section className="hero-section">
          <div className="hero-card">
            <button
              type="button"
              className="hero-arrow prev"
              onClick={() =>
                setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="hero-content">
              <span className="hero-pill">
                <Sprout size={14} /> {activeSlide.pill}
              </span>
              <h1 className="hero-title">
                {activeSlide.title}
                <span>{activeSlide.highlight}</span>
                {activeSlide.titleEnd}
              </h1>
              <p className="hero-desc">{activeSlide.desc}</p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary btn-primary-lg"
                  onClick={() =>
                    activeSlide.ctaCategory
                      ? handleCategorySelect(activeSlide.ctaCategory)
                      : scrollToSection(activeSlide.ctaTarget)
                  }
                >
                  {activeSlide.ctaLabel}
                </button>
                <button
                  type="button"
                  className="btn-outline-pill"
                  onClick={() =>
                    activeSlide.secondaryCategory
                      ? handleCategorySelect(activeSlide.secondaryCategory)
                      : scrollToSection(activeSlide.secondaryTarget)
                  }
                >
                  {activeSlide.secondaryLabel}
                </button>
              </div>
            </div>

            <div className="hero-media">
              <img src={activeSlide.image} alt={activeSlide.alt} />
            </div>

            <button
              type="button"
              className="hero-arrow next"
              onClick={() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>

            <div className="hero-dots" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.pill}
                  type="button"
                  className={`hero-dot ${heroIndex === idx ? 'active' : ''}`}
                  onClick={() => setHeroIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4-Column Yellow Trust / USP Strip */}
        <section className="yellow-usp-strip" aria-label="Store guarantees">
          <div className="yellow-usp-item">
            <span className="yellow-usp-icon"><Truck size={18} /></span>
            <div>
              <h4>Break-Free Packing</h4>
              <p>Cushioned ceramic transit</p>
            </div>
          </div>
          <div className="yellow-usp-item">
            <span className="yellow-usp-icon"><ShieldCheck size={18} /></span>
            <div>
              <h4>Drainage-Ready</h4>
              <p>Saucers &amp; drain trays</p>
            </div>
          </div>
          <div className="yellow-usp-item">
            <span className="yellow-usp-icon"><Sparkles size={18} /></span>
            <div>
              <h4>Artisan Finishes</h4>
              <p>Hand-painted &amp; glossy</p>
            </div>
          </div>
          <div className="yellow-usp-item">
            <span className="yellow-usp-icon"><Leaf size={18} /></span>
            <div>
              <h4>30-Day Support</h4>
              <p>Free transit replacement</p>
            </div>
          </div>
        </section>
      </main>

      {/* Full-Width Dark Forest-Green Circular Quick-Category Strip */}
      <section className="circular-cat-band" aria-label="Quick category links">
        <div className="circular-cat-inner">
          {QUICK_CIRCLE_CATEGORIES.map((item, idx) => (
            <button
              key={`${item.label}-${idx}`}
              type="button"
              className={`circular-cat-btn ${
                selectedCategory === item.id && idx < 5 ? 'active' : ''
              }`}
              onClick={() => handleCategorySelect(item.id)}
            >
              <span className="circular-cat-avatar">
                <img src={item.img} alt={item.label} />
              </span>
              <span className="circular-cat-label">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="container">
        {/* Shop by Category Banner Cards */}
        <section id="categories-section" className="category-section-wrap">
          <div className="section-header">
            <div>
              <h2 className="section-h2">Shop by Category</h2>
              <p className="section-subtitle">
                Browse our 4 signature planter collections organized for every space
              </p>
            </div>
          </div>

          <div className="category-cards-grid">
            {categoryCards.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-banner-card ${
                  selectedCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => handleCategorySelect(cat.id)}
              >
                <img src={cat.cover} alt={cat.name} />
                <div className="category-banner-overlay">
                  <span className="category-banner-badge">{cat.badge}</span>
                  <h3 className="category-banner-title">{cat.name}</h3>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Filter Bar & Organized Product Catalog */}
        <section id="catalog-section" style={{ paddingTop: '12px' }}>
          <div className="filter-bar">
            <div className="pill-tabs" role="tablist" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`pill-tab ${
                    selectedCategory === cat.id ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {groupedByCategory.length === 0 ? (
            <div
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center',
                border: '1px solid var(--color-border-card)',
              }}
            >
              <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>
                No pots matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                className="btn-primary"
                style={{ marginTop: '14px' }}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            groupedByCategory.map(({ category, items }) => (
              <div key={category.id} className="category-group-block">
                <div className="category-group-header">
                  <div>
                    <h2 className="section-h2">{category.name}</h2>
                    <p className="section-subtitle">{category.subtitle}</p>
                  </div>
                  <span className="category-group-count">
                    {items.length} {items.length === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                <div className="product-grid">
                  {items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={addToCart}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </section>

        {/* 3-Column Combos at Special Prices */}
        <section id="combos-section" className="combos-section">
          <div className="section-header">
            <div>
              <h2 className="section-h2">Combos at Special Prices</h2>
              <p className="section-subtitle">
                Save more with matching 3-piece ceramic sets &amp; 31-piece nursery bundles
              </p>
            </div>
          </div>

          <div className="combos-grid">
            {COMBO_OFFERS.map((combo) => (
              <div
                key={combo.title}
                className="combo-card"
                onClick={() => handleCategorySelect(combo.category)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleCategorySelect(combo.category)}
              >
                <img src={combo.image} alt={combo.title} />
                <div className="combo-overlay">
                  <span className="combo-price-pill">{combo.pill}</span>
                  <h3 style={{ margin: 0, fontSize: '22px', color: '#ffffff' }}>
                    {combo.title}
                  </h3>
                  <button type="button" className="combo-cta-pill">
                    SHOP NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Emerald Green Process Band: From Our Studio to Your Home */}
      <section className="process-band">
        <div className="process-inner">
          <h2 className="section-h2" style={{ color: '#ffffff' }}>
            From Our Studio to Your Home
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.88)' }}>
            Every planter at The Mitty goes through careful curation and shock-proof packaging
          </p>

          <div className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="process-card">
                <img src={step.image} alt={step.title} />
                <div className="process-card-body">
                  <span className="process-step-num">{step.step}</span>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Mitty vs The Rest Comparison Table */}
      <section className="comparison-section">
        <div className="comparison-inner">
          <div style={{ textAlign: 'center' }}>
            <h2 className="section-h2">The Mitty vs The Rest</h2>
            <p className="section-subtitle">
              Why plant parents choose The Mitty over local roadside stalls
            </p>
          </div>

          <div className="comparison-table-wrap">
            <div className="comparison-row comparison-header">
              <div className="comparison-cell">What You Get</div>
              <div className="comparison-cell">Local Nurseries</div>
              <div className="comparison-cell comparison-highlight">
                <span className="comparison-highlight-pill">The Mitty</span>
              </div>
              <div className="comparison-cell">Others</div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="comparison-row">
                <div className="comparison-cell">{row.feature}</div>
                <div className="comparison-cell" style={{ color: '#5a5f66' }}>
                  {row.local}
                </div>
                <div className="comparison-cell comparison-highlight">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Check size={14} color="#f9d949" /> {row.mitty}
                  </span>
                </div>
                <div className="comparison-cell" style={{ color: '#5a5f66' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Minus size={12} /> {row.others}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        {/* Customer Testimonials */}
        <section className="testimonials-section">
          <div className="section-header">
            <div>
              <h2 className="section-h2">Happy Plant Parents &amp; Counting</h2>
              <p className="section-subtitle">
                Real feedback from homes &amp; balconies styled with The Mitty planters
              </p>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={`testimonial-card ${t.tone}`}>
                <div>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '10px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} fill="#0f3a29" color="#0f3a29" />
                    ))}
                  </div>
                  <p className="testimonial-quote">{t.quote}</p>
                </div>
                <div className="testimonial-author">
                  <span className="testimonial-avatar">{t.initials}</span>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {t.name} <BadgeCheck size={14} color="#00b566" />
                    </div>
                    <div style={{ fontSize: '11px', color: '#5a5f66' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Plant & Pot Care Tips & Guides */}
        <section id="guides-section" className="guides-section">
          <div className="section-header">
            <div>
              <h2 className="section-h2">Plant &amp; Pot Care Guides</h2>
              <p className="section-subtitle">
                Practical tips to pair the right pot size, drainage, and material with your plants
              </p>
            </div>
          </div>

          <div className="guides-grid">
            {CARE_GUIDES.map((g) => (
              <article key={g.title} className="guide-card">
                <img src={g.image} alt={g.title} />
                <div className="guide-body">
                  <h4>{g.title}</h4>
                  <p>{g.excerpt}</p>
                  <button
                    type="button"
                    className="ref-link"
                    style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
                    onClick={() => scrollToSection('catalog-section')}
                  >
                    Explore matching pots →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pre-Footer Support CTA Banner */}
        <section className="prefooter-cta">
          <div>
            <h3>Stuck choosing the right pot for your plant?</h3>
            <p>We&apos;re here to help you pick the ideal size, saucer, and stand.</p>
          </div>
          <button
            type="button"
            className="btn-dark-pill"
            onClick={() => setIsCartOpen(true)}
          >
            <MessageCircle size={16} />
            Chat With Us
          </button>
        </section>
      </div>

      {/* Rich Dark Forest-Green Footer with Logo & Newsletter */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-logo-badge">
              <img src="/images/the-mitty-logo.jpg" alt="The Mitty by Astrikcoders" />
            </div>
            <p className="footer-muted">
              Plants &amp; Beautiful Pots by Astrikcoders. Subscribe for new ceramic drops,
              balcony styling ideas, and combo deals.
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) {
                  setNewsletterSaved(true);
                  setNewsletterEmail('');
                }
              }}
            >
              <input
                type="email"
                placeholder="Enter email address"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  setNewsletterSaved(false);
                }}
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
            {newsletterSaved && (
              <p style={{ color: '#f9d949', fontSize: '12px', marginTop: '6px' }}>
                Subscribed! Watch your inbox for The Mitty updates.
              </p>
            )}
            <div className="social-row">
              <button type="button" className="social-btn" aria-label="Instagram">
                <Instagram size={16} />
              </button>
              <button type="button" className="social-btn" aria-label="Facebook">
                <Facebook size={16} />
              </button>
              <button type="button" className="social-btn" aria-label="YouTube">
                <Youtube size={16} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="footer-h3">Shop</h3>
            <ul className="footer-links">
              {categoryCards.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => handleCategorySelect(c.id)}>
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-h3">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => scrollToSection('combos-section')}>
                  Combos at Special Prices
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('guides-section')}>
                  Plant &amp; Pot Care Guides
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setIsCartOpen(true)}>
                  View Shopping Cart
                </button>
              </li>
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
              <br />
              Pan-India Cushioned Delivery
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The mittyby Astrikcoders. All rights reserved.</span>
          <span>Terms &amp; Conditions • Shipping Policy • Privacy Policy</span>
        </div>

        <div className="footer-stamp-strip" aria-hidden="true">
          <span className="footer-stamp" style={{ background: '#00b566', color: '#ffffff' }}>
            PLANTS GROW PEOPLE
          </span>
          <span className="footer-stamp" style={{ background: '#fff6f4', color: '#0f3a29' }}>
            THE MITTY BY ASTRIKCODERS
          </span>
          <span className="footer-stamp" style={{ background: '#f9d949', color: '#0f3a29' }}>
            BEAUTIFUL POTS &amp; PLANTERS
          </span>
          <span className="footer-stamp" style={{ background: '#fdeae6', color: '#0f3a29' }}>
            PEOPLE GROW PLANTS
          </span>
        </div>
      </footer>

      {/* Floating WhatsApp Support Button */}
      <button
        type="button"
        className="whatsapp-fab"
        onClick={() => scrollToSection('guides-section')}
        aria-label="WhatsApp Support"
        title="Need help choosing a pot?"
      >
        <MessageCircle size={24} />
      </button>

      {/* Mobile Slide-Out Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="drawer-backdrop"
          style={{ justifyContent: 'flex-start' }}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <aside
            className="drawer-panel"
            style={{ maxWidth: '300px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--color-border-card)' }}>
              <img src="/images/the-mitty-logo.jpg" alt="The Mitty" style={{ height: '38px', width: 'auto' }} />
              <button
                type="button"
                className="modal-close"
                style={{ position: 'static' }}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '16px' }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`mobile-drawer-link ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
              <button
                type="button"
                className="mobile-drawer-link"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToSection('combos-section');
                }}
              >
                Combos at Special Prices
              </button>
              <button
                type="button"
                className="mobile-drawer-link"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToSection('guides-section');
                }}
              >
                Plant &amp; Pot Care Guides
              </button>
            </nav>
          </aside>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickViewProduct(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
            <div className="modal-img">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} />
            </div>
            <div className="modal-body">
              <span className="product-cat-label">
                {quickViewProduct.categoryLabel}
              </span>
              <h2 className="section-h2" style={{ lineHeight: 1.25 }}>
                {quickViewProduct.name}
              </h2>
              <div className="product-meta-row">
                <span>Size: {quickViewProduct.size} · {quickViewProduct.material}</span>
                <span className="product-rating">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  {quickViewProduct.rating} ({quickViewProduct.reviews} reviews)
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#5a5f66' }}>
                {quickViewProduct.description}
              </p>
              <div className="price-group" style={{ marginTop: '4px' }}>
                <span className="price-current" style={{ fontSize: '22px' }}>
                  ₹{quickViewProduct.price}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="price-old">₹{quickViewProduct.originalPrice}</span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                <button
                  type="button"
                  className="btn-primary btn-primary-lg"
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                >
                  Add to Cart
                </button>
                <a
                  href={quickViewProduct.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ref-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Source Listing <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setIsCartOpen(false)}
        >
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 className="section-h2" style={{ fontSize: '20px' }}>
                Your Cart ({totalItems})
              </h2>
              <button
                type="button"
                className="modal-close"
                style={{ position: 'static' }}
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={16} />
              </button>
            </div>

            <div className="drawer-items">
              {orderPlaced ? (
                <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                  <CheckCircle2 size={44} color="#00b566" style={{ margin: '0 auto 12px' }} />
                  <h4 style={{ margin: '0 0 6px', fontSize: '18px' }}>Order Confirmed!</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#5a5f66' }}>
                    Thank you for shopping with The Mitty. Your planters are being packed with care.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p style={{ color: '#5a5f66', fontSize: '14px', textAlign: 'center', marginTop: '40px' }}>
                  Your cart is empty. Add your favorite ceramic or garden pots!
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#5a5f66', marginTop: '2px' }}>
                        ₹{item.price} each
                      </div>
                    </div>
                    <div className="qty-controls">
                      <button type="button" onClick={() => updateQty(item.id, -1)}>
                        -
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !orderPlaced && (
              <div style={{ borderTop: '1px solid var(--color-border-card)', paddingTop: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontWeight: 700 }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <button
                  type="button"
                  className="btn-primary btn-primary-lg"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setCart([]);
                    setOrderPlaced(true);
                  }}
                >
                  Place Order · ₹{subtotal}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
