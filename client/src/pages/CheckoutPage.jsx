import React, { useState } from 'react';
import { Shield, CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export const CheckoutPage = ({ setActivePage }) => {
  const { user, setAuthModalOpen } = useAuth();
  const { cartItems, subtotal, clearCart } = useCart();
  const { addToast } = useToast();

  const [fullName, setFullName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card / Demo Payment');
  const [loading, setLoading] = useState(false);

  const shippingCost = subtotal > 100 ? 0 : 15.0;
  const grandTotal = subtotal + shippingCost;

  if (!user) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <div className="glass-panel" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem 2rem', borderRadius: 'var(--radius-lg)' }}>
          <Shield size={48} color="#818cf8" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Authentication Required</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Please sign in or create an account to complete your order checkout.
          </p>
          <button onClick={() => setAuthModalOpen(true)} className="btn-primary" style={{ margin: '0 auto' }}>
            Sign In / Register Now
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address || !city || !postalCode) {
      addToast('Please fill out all shipping address fields', 'error');
      return;
    }

    setLoading(true);
    try {
      const orderPayload = {
        items: cartItems.map((i) => ({
          product: i.product,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
        shippingAddress: {
          fullName,
          address,
          city,
          postalCode,
          country,
        },
        paymentMethod,
        totalAmount: grandTotal,
      };

      await api.createOrder(orderPayload);
      clearCart();
      addToast('Order placed successfully! 📦', 'success');
      setActivePage('orders');
    } catch (err) {
      addToast(err.message || 'Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <button
        onClick={() => setActivePage('cart')}
        className="btn-secondary"
        style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}
      >
        <ArrowLeft size={16} />
        Back to Cart
      </button>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Checkout</h1>

      <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {/* Shipping Information */}
        <div style={{ gridColumn: 'span 2' }}>
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Truck size={20} color="#818cf8" />
              Shipping Details
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Full Name</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="123 Innovation Way, Suite 400"
                  className="input-field"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div>
                <label className="label">City</label>
                <input
                  type="text"
                  required
                  placeholder="San Francisco"
                  className="input-field"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Postal Code</label>
                <input
                  type="text"
                  required
                  placeholder="94105"
                  className="input-field"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Country</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} color="#34d399" />
              Payment Method
            </h2>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['Credit Card / Demo Payment', 'PayPal Sandbox', 'Cash on Delivery'].map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    flex: 1,
                    minWidth: '180px',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    background: paymentMethod === method ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.03)',
                    border: paymentMethod === method ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <input
                    type="radio"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                  />
                  <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{method}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Items Review Summary */}
        <div className="glass-panel" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.75rem' }}>
            Review Items ({cartItems.length})
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '280px', overflowY: 'auto', marginBottom: '1.5rem' }}>
            {cartItems.map((item) => (
              <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity} × ${item.price.toFixed(2)}</div>
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-sub)' }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--text-sub)' }}>
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 800, color: '#ffffff' }}>
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.9rem', fontSize: '1rem' }}
          >
            {loading ? (
              'Processing Order...'
            ) : (
              <>
                <CheckCircle size={18} />
                Place Order (${grandTotal.toFixed(2)})
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
