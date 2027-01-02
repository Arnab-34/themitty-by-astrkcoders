'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

const CART_STORAGE_KEY = 'the_mitty_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setCart(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!cartLoaded) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, cartLoaded]);

  const addToCart = (product, options = {}) => {
    const qty = options.qty ?? 1;
    const variantLabel = options.variantLabel || product.size;
    const colorName = options.colorName || product.colors?.[0]?.name || '';
    const unitPrice = options.price ?? product.price;
    const image = options.image || product.image;
    const cartKey = `${product.id}__${variantLabel}__${colorName}`;

    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((i) => (i.cartKey || i.id) === cartKey);
      if (existing) {
        return prev.map((i) =>
          (i.cartKey || i.id) === cartKey ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          cartKey,
          name: product.name,
          price: unitPrice,
          image,
          variantLabel,
          colorName,
          qty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          (i.cartKey || i.id) === cartKey ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQty,
      }}
    >
      {children}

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
                cart.map((item) => {
                  const key = item.cartKey || item.id;
                  return (
                    <div key={key} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.name}
                        </div>
                        {(item.variantLabel || item.colorName) && (
                          <div style={{ fontSize: '11px', color: '#5a5f66', marginTop: '1px' }}>
                            {[item.variantLabel, item.colorName].filter(Boolean).join(' · ')}
                          </div>
                        )}
                        <div style={{ fontSize: '12px', color: '#009955', fontWeight: 600, marginTop: '2px' }}>
                          ₹{item.price} each
                        </div>
                      </div>
                      <div className="qty-controls">
                        <button type="button" onClick={() => updateQty(key, -1)}>
                          -
                        </button>
                        <span style={{ fontSize: '13px', fontWeight: 600 }}>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(key, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  );
                })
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
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
