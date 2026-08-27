import React from 'react';
import { Store, ShieldCheck, Truck, RefreshCw, Lock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer
      style={{
        background: 'rgba(7, 10, 18, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '3rem 0 2rem 0',
        marginTop: '5rem',
      }}
    >
      <div className="container">
        {/* Features bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            paddingBottom: '2.5rem',
            marginBottom: '2.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.12)', color: '#818cf8' }}>
              <Truck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Express Delivery</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Free shipping on orders over $100</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(6, 182, 212, 0.12)', color: '#22d3ee' }}>
              <Lock size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>JWT Authenticated</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Role-based secure access tokens</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.12)', color: '#c084fc' }}>
              <RefreshCw size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>30-Day Guarantee</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No questions asked easy returns</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', color: '#34d399' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Admin Order Tracking</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real-time status updates timeline</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Store size={18} color="#818cf8" />
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-sub)' }}>
              AuraCart E-Commerce System
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} AuraCart Store. React + Node.js + Express + MongoDB. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
