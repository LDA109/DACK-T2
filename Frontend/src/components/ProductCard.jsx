import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import { cartAPI } from '../api';
import { useApp } from '../store/AppContext';
import { useState } from 'react';

// Random but stable rating based on product id
const getRating = (id) => {
  const ratings = [4.0, 4.2, 4.5, 4.7, 4.8, 5.0];
  const idx = Math.abs(id?.charCodeAt(0) || 0) % ratings.length;
  return ratings[idx];
};

export default function ProductCard({ product }) {
  const { user, setCartCount, cartCount } = useApp();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return navigate('/auth');
    if (product._id?.startsWith('p')) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
      return;
    }
    setAdding(true);
    try {
      await cartAPI.addItem({ product: product._id, quantity: 1 });
      setCartCount(cartCount + 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  const price = product.price?.toLocaleString('vi-VN');
  const rating = getRating(product._id);
  const link = `/products/${product._id}`;

  return (
    <Link
      to={link}
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* IMAGE */}
      <div style={{
        position: 'relative', aspectRatio: '3/4',
        overflow: 'hidden', borderRadius: 0,
        background: '#f3f3f3', marginBottom: 12
      }}>
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop'}
          alt={product.title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 0.5s ease'
          }}
          loading="lazy"
        />

        {/* Dark overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0)',
          ...(hovered && { background: 'rgba(0,0,0,0.12)' }),
          transition: 'background 0.3s ease'
        }} />

        {/* Wishlist button – always visible top-right */}
        <button
          onClick={e => { e.preventDefault(); e.stopPropagation(); setLiked(!liked); }}
          style={{
            position: 'absolute', top: 12, right: 12,
            width: 36, height: 36, borderRadius: '50%',
            background: liked ? '#ef4444' : 'rgba(255,255,255,0.95)',
            color: liked ? '#fff' : '#555',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            transition: 'all 0.2s ease',
            transform: hovered ? 'scale(1)' : 'scale(0.95)',
            opacity: hovered ? 1 : 0.7
          }}
        >
          <FiHeart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>

        {/* Add to cart – slides up on hover */}
        <div style={{
          position: 'absolute', bottom: 12, left: 12, right: 12,
          transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          opacity: hovered ? 1 : 0,
          transition: 'all 0.3s ease'
        }}>
          <button
            onClick={handleAddToCart}
            disabled={adding}
            style={{
              width: '100%', padding: '10px 0',
              borderRadius: 12, border: 'none', cursor: adding ? 'wait' : 'pointer',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              background: added ? '#22c55e' : 'rgba(255,255,255,0.96)',
              color: added ? '#fff' : '#111',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              backdropFilter: 'blur(8px)',
              transition: 'background 0.2s ease'
            }}
          >
            <FiShoppingBag size={13} />
            {added ? 'Đã thêm ✓' : adding ? 'Đang thêm...' : 'Thêm vào giỏ'}
          </button>
        </div>
      </div>

      {/* INFO */}
      <div>
        {/* Category badge */}
        <p style={{ fontSize: 10, color: '#aaa', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>
          {product.category?.name || 'Thời trang'}
        </p>

        {/* Title */}
        <h3 style={{
          fontSize: 13, fontWeight: 600, color: '#111',
          lineHeight: 1.45, marginBottom: 6,
          display: '-webkit-box', WebkitBoxOrient: 'vertical',
          WebkitLineClamp: 2, overflow: 'hidden'
        }}>
          {product.title}
        </h3>

        {/* Stars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <div style={{ display: 'flex', gap: 1 }}>
            {[1,2,3,4,5].map(s => (
              <AiFillStar
                key={s} size={11}
                color={s <= Math.round(rating) ? '#facc15' : '#e5e7eb'}
              />
            ))}
          </div>
          <span style={{ fontSize: 11, color: '#aaa' }}>{rating}</span>
        </div>

        {/* Price */}
        <p style={{ fontSize: 15, fontWeight: 800, color: '#111' }}>{price}₫</p>
      </div>
    </Link>
  );
}
