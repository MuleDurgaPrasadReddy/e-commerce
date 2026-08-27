import React from 'react';
import { ShoppingCart, Trash2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage = ({ setActivePage }) => {
  const { cartItems, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();

  const shippingCost = subtotal > 100 ? 0 : 15.0;
  const grandTotal = subtotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <div
          className="glass-panel"
          style={{
            maxWidth: '550px',
            margin: '0 auto',
            padding: '3.5rem 2rem',
            borderRadius: 'var(--radius-lg)',
          }}
        >
          <div
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.15)',
              color: '#818cf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
            }}
          >
            <ShoppingCart size={32} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Your Shopping Cart is Empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Looks like you haven't added any items to your cart yet. Explore our curated store catalog!
          </p>
          <button
            onClick={() => setActivePage('home')}
            className="btn-primary"
            style={{ margin: '0 auto' }}
          >
            <ArrowLeft size={18} />
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Shopping Cart</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Review your selected items before proceeding to checkout.
          </p>
        </div>

        <button
          onClick={clearCart}
          className="btn-danger"
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Trash2 size={16} />
          Clear Cart
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
        {/* Cart Item List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', gridColumn: 'span 2' }}>
          {cartItems.map((item) => (
            <div
              key={item.product}
              className="glass-panel"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                flexWrap: 'wrap',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: 'var(--radius-sm)',
                  objectFit: 'cover',
                  background: '#0f172a',
                }}
              />

              <div style={{ flex: 1, minWidth: '200px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {item.name}
                </h3>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Unit Price: ${item.price.toFixed(2)}
                </span>
              </div>

              {/* Quantity Modifier */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.03)' }}>
                <button
                  onClick={() => updateQuantity(item.product, item.quantity - 1)}
                  style={{ padding: '0.4rem 0.75rem', background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontWeight: 700 }}
                >
                  -
                </button>
                <span style={{ fontWeight: 800, padding: '0 0.4rem', fontSize: '0.95rem' }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.product, item.quantity + 1)}
                  style={{ padding: '0.4rem 0.75rem', background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontWeight: 700 }}
                >
                  +
                </button>
              </div>

              {/* Item Line Total */}
              <div style={{ textAlign: 'right', minWidth: '100px' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => removeFromCart(item.product)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f43f5e')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary Panel */}
        <div
          className="glass-panel"
          style={{
            padding: '1.75rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-active)',
          }}
        >
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.75rem' }}>
            Order Summary
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-sub)' }}>
              <span>Subtotal</span>
              <span style={{ fontWeight: 700, color: '#ffffff' }}>${subtotal.toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-sub)' }}>
              <span>Estimated Shipping</span>
              <span style={{ fontWeight: 700, color: shippingCost === 0 ? '#10b981' : '#ffffff' }}>
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            {shippingCost === 0 && (
              <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>
                🎉 You unlocked free express delivery!
              </span>
            )}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.25rem', marginBottom: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>Total Amount</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => setActivePage('checkout')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.9rem', fontSize: '1rem' }}
          >
            Proceed to Checkout
            <ArrowRight size={18} />
          </button>

          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={16} color="#34d399" />
            <span>256-Bit Encrypted Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
};
