import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productAPI, categoryAPI } from '../api';
import ProductCard from '../components/ProductCard';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS, CATEGORY_IMAGES } from '../data/fallback';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800&auto=format&fit=crop&q=80',
    tag: 'SS/25',
    title: 'THE NEW\nSTANDARD',
    subtitle: 'Khám phá bộ sưu tập mùa xuân hè. Sự giao thoa giữa nét cổ điển và hơi thở thời đại.',
  },
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&auto=format&fit=crop&q=80',
    tag: 'EDITORIAL',
    title: 'URBAN\nELEGANCE',
    subtitle: 'Nâng tầm phong cách cá nhân với những đường cắt tinh xảo nhất.',
  },
];

export default function HomePage() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroAnimating, setHeroAnimating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    productAPI.getAll({ limit: 4 }).then(res => {
      if (res.data?.length > 0) setProducts(res.data);
    }).catch(() => {});
    categoryAPI.getTree().then(res => {
      if (res.data?.length > 0) setCategories(res.data);
    }).catch(() => {
      const flat = FALLBACK_CATEGORIES.flatMap(c => [c, ...(c.children || [])]);
      setCategories(flat);  
    });
  }, []);

  const goToSlide = useCallback((idx) => {
    if (heroAnimating) return;
    setHeroAnimating(true);
    setHeroIndex(idx);
    setTimeout(() => setHeroAnimating(false), 800);
  }, [heroAnimating]);

  useEffect(() => {
    const t = setInterval(() => {
      goToSlide((heroIndex + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(t);
  }, [heroIndex, goToSlide]);

  const currentSlide = HERO_SLIDES[heroIndex];

  return (
    <div className="animate-fadeIn">
      {/* ===== HERO FULLSCREEN ===== */}
      <section style={{ position: 'relative', height: '100vh', marginTop: '-64px', overflow: 'hidden', background: '#000' }}>
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={i}
            style={{ 
              position: 'absolute', inset: 0,
              transition: 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
              opacity: i === heroIndex ? 1 : 0,
              zIndex: i === heroIndex ? 1 : 0
            }}
          >
            <img 
              src={slide.image} 
              alt="" 
              style={{ 
                width: '100%', height: '100%', objectFit: 'cover',
                transform: i === heroIndex ? 'scale(1)' : 'scale(1.05)', 
                transition: 'transform 8s ease-out' 
              }} 
            />
            {/* Dark overlay for text contrast */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 60%)' }} />
          </div>
        ))}

        <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', alignItems: 'center' }}>
          <div style={{ maxWidth: 1440, width: '100%', margin: '0 auto', padding: '0 40px' }}>
            <div key={heroIndex} className="animate-fadeInUp" style={{ maxWidth: 600 }}>
              <p style={{
                color: '#fff', fontSize: 13, letterSpacing: '0.2em', 
                marginBottom: 20, fontWeight: 500
              }}>
                {currentSlide.tag}
              </p>
              <h1 className="font-serif" style={{ 
                color: '#fff', fontSize: 'clamp(60px, 8vw, 100px)', 
                lineHeight: 0.9, letterSpacing: '-0.02em', 
                whiteSpace: 'pre-line', marginBottom: 32 
              }}>
                {currentSlide.title}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.6, marginBottom: 40, fontWeight: 300 }}>
                {currentSlide.subtitle}
              </p>
              <button
                onClick={() => navigate('/products')}
                style={{
                  background: '#fff', color: '#000', border: '1px solid #fff',
                  padding: '16px 40px', fontSize: 12, fontWeight: 600, 
                  letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
              >
                Khám phá
              </button>
            </div>
          </div>
        </div>

        {/* Slide Controls Thin */}
        <div style={{ position: 'absolute', bottom: 40, right: 40, zIndex: 10, display: 'flex', gap: 16 }}>
          <button
            onClick={() => goToSlide((heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            style={{ width: 48, height: 48, border: '1px solid rgba(255,255,255,0.3)', background: 'transparent', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <FiArrowLeft size={18} strokeWidth={1} />
          </button>
          <button
            onClick={() => goToSlide((heroIndex + 1) % HERO_SLIDES.length)}
            style={{ width: 48, height: 48, border: '1px solid rgba(255,255,255,0.3)', background: 'transparent', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <FiArrowRight size={18} strokeWidth={1} />
          </button>
        </div>
      </section>

      {/* ===== CURATED SELECTION ===== */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '120px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid #000', paddingBottom: 24, marginBottom: 48 }}>
          <h2 className="font-serif" style={{ fontSize: 32, fontWeight: 400 }}>New Arrivals</h2>
          <Link to="/products" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#000', textDecoration: 'none', fontWeight: 600 }}>
            View All
          </Link>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
          {products.slice(0, 4).map(p => (
            <div key={p._id} style={{ borderRight: '1px solid #eee', paddingRight: 24 }}>
               <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== EDITORIAL BANNER ===== */}
      <section style={{ width: '100%', height: '80vh', position: 'relative' }}>
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&auto=format&fit=crop&q=80"
          alt="Campaign"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ textAlign: 'center', color: '#fff' }}>
             <h2 className="font-serif" style={{ fontSize: 64, fontWeight: 400, letterSpacing: '0.05em', marginBottom: 24 }}>Timeless.</h2>
             <button
                onClick={() => navigate('/products')}
                style={{
                  background: 'transparent', color: '#fff', border: '1px solid #fff',
                  padding: '14px 40px', fontSize: 12, fontWeight: 600, 
                  letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
              >
                Shop Campaign
              </button>
          </div>
        </div>
      </section>

      <div style={{ height: 100 }} />
    </div>
  );
}
