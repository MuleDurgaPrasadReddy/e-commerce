import React from 'react';
import { Star, ShoppingCart, Eye, PackageCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;

  return (
    <div
      className="glass-panel glass-panel-hover"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Image Container */}
      <div style={{ position: 'relative', width: '100%', paddingTop: '75%', overflow: 'hidden', background: '#111827' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Category Tag */}
        <span
          style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '0.25rem 0.65rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#a5b4fc',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {product.category}
        </span>

        {/* Stock status indicator */}
        <span
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            background: isOutOfStock ? 'rgba(244, 63, 94, 0.85)' : 'rgba(16, 185, 129, 0.85)',
            backdropFilter: 'blur(8px)',
            padding: '0.25rem 0.65rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#ffffff',
          }}
        >
          {isOutOfStock ? 'Out of Stock' : `${product.stock} in stock`}
        </span>
      </div>

      {/* Content Container */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
          <Star size={14} color="#f59e0b" fill="#f59e0b" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fef08a' }}>
            {product.rating ? product.rating.toFixed(1) : '4.8'}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            ({product.numReviews || 12} reviews)
          </span>
        </div>

        {/* Name */}
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            lineHeight: 1.35,
            marginBottom: '0.5rem',
            color: '#ffffff',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '2.7em',
          }}
        >
          {product.name}
        </h3>

        {/* Description snippet */}
        <p
          style={{
            fontSize: '0.825rem',
            color: 'var(--text-muted)',
            marginBottom: '1rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>

        {/* Footer Actions */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', pt: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <span style={{ fontSize: '0.7rem', display: 'block', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Price</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => onQuickView(product)}
              title="Quick View"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-sub)',
                padding: '0.6rem',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <Eye size={18} />
            </button>

            <button
              disabled={isOutOfStock}
              onClick={() => addToCart(product)}
              className="btn-primary"
              style={{
                padding: '0.6rem 0.9rem',
                fontSize: '0.85rem',
                opacity: isOutOfStock ? 0.5 : 1,
                cursor: isOutOfStock ? 'not-allowed' : 'pointer',
              }}
            >
              <ShoppingCart size={16} />
              {isOutOfStock ? 'Sold Out' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
