import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { categoryAPI } from '../api';
import { useApp } from '../store/AppContext';
import { FALLBACK_CATEGORIES } from '../data/fallback';

export default function Navbar() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, cartCount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    categoryAPI.getTree().then(res => {
      if (res.data?.length > 0) setCategories(res.data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?title=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header 
        style={{ 
          position: 'sticky', top: 0, zIndex: 50, 
          background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
          borderBottom: scrolled ? '1px solid #eaeaea' : '1px solid transparent',
          transition: 'all 0.3s'
        }}
      >
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
          
          {/* Mobile Toggle */}
          <button
            className="lg:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0' }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', color: '#000', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <span style={{ width: 28, height: 28, background: '#000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, borderRadius: 2 }}>N</span>
            <span className="font-serif" style={{ fontSize: 20, fontWeight: 500, letterSpacing: '0.05em' }}>Nextgen</span>
          </Link>

          {/* Desktop Categories */}
          <nav className="hidden lg:flex" style={{ flex: 1, gap: 24, paddingLeft: 16 }}>
            {categories.map((cat) => (
              <div
                key={cat._id}
                style={{ position: 'relative' }}
                onMouseEnter={() => setActiveDropdown(cat._id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button 
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', 
                    fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em',
                    padding: '24px 0', cursor: 'pointer', color: activeDropdown === cat._id ? '#000' : '#555' 
                  }}
                >
                  {cat.name}
                  <FiChevronDown size={14} style={{ transition: 'transform 0.2s', transform: activeDropdown === cat._id ? 'rotate(180deg)' : 'none' }} />
                </button>

                {/* Dropdown Content */}
                {activeDropdown === cat._id && cat.children?.length > 0 && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, minWidth: 200, paddingTop: 1 }}>
                    <div style={{ background: '#fff', border: '1px solid #eee', padding: '16px 0', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
                      {cat.children.map((child) => (
                        <Link
                          key={child._id}
                          to={`/products?category=${child._id}`}
                          style={{
                            display: 'block', padding: '8px 24px', fontSize: 13, color: '#555',
                            textDecoration: 'none', transition: 'all 0.2s'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.color = '#000'; e.currentTarget.style.paddingLeft = '28px'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = '#555'; e.currentTarget.style.paddingLeft = '24px'; }}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginLeft: 'auto' }}>
            
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #000', paddingBottom: 4 }}>
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="SEARCH..."
                  style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 12, width: 140, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                />
                <button type="button" onClick={() => setSearchOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 4px', color: '#555' }}><FiX size={16} /></button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000', padding: 0 }}>
                <FiSearch size={18} strokeWidth={1.5} />
              </button>
            )}

            {/* User Dropdown */}
            {user ? (
               <div style={{ position: 'relative' }} onMouseEnter={() => setActiveDropdown('user')} onMouseLeave={() => setActiveDropdown(null)}>
                 <button style={{ 
                    background: 'none', border: 'none', cursor: 'pointer', color: '#000', padding: '24px 0', 
                    fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' 
                 }}>
                   {user.username}
                 </button>
                 
                 {activeDropdown === 'user' && (
                   <div style={{ position: 'absolute', top: '100%', right: 0, minWidth: 200, paddingTop: 1 }}>
                     <div style={{ background: '#fff', border: '1px solid #eee', padding: '16px 0', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
                       <div style={{ padding: '0 24px 12px', borderBottom: '1px solid #f5f5f5', marginBottom: 8 }}>
                         <p style={{ fontSize: 13, fontWeight: 600 }}>{user.username}</p>
                         <p style={{ fontSize: 12, color: '#888' }}>{user.email}</p>
                       </div>
                       <Link to="/orders" style={{ display: 'block', padding: '8px 24px', fontSize: 13, color: '#555', textDecoration: 'none' }}
                          onMouseEnter={e => e.currentTarget.style.color = '#000'} onMouseLeave={e => e.currentTarget.style.color = '#555'}>
                         My Orders
                       </Link>
                       <button onClick={logout} style={{ width: '100%', textAlign: 'left', padding: '8px 24px', fontSize: 13, color: '#d93025', background: 'none', border: 'none', cursor: 'pointer' }}>
                         Sign Out
                       </button>
                     </div>
                   </div>
                 )}
               </div>
            ) : (
               <Link to="/auth" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: '#000', textDecoration: 'none', letterSpacing: '0.1em' }}>
                 Log In
               </Link>
            )}

            {/* Cart Button */}
            <Link to="/cart" style={{ position: 'relative', color: '#000', padding: 0 }}>
              <FiShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span style={{ 
                  position: 'absolute', top: -6, right: -8, 
                  background: '#000', color: '#fff', fontSize: 10, fontWeight: 600,
                  width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '50%'
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>

        {/* Mobile Dropdown Menu (Fixed Fullscreen) */}
        {mobileOpen && (
          <div className="lg:hidden" style={{ position: 'absolute', top: 64, left: 0, right: 0, background: '#fff', height: 'calc(100vh - 64px)', overflowY: 'auto', padding: '24px', borderTop: '1px solid #eee' }}>
             {categories.map((cat) => (
                <div key={cat._id} style={{ marginBottom: 32 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: 16 }}>{cat.name}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {cat.children?.map((child) => (
                      <Link key={child._id} to={`/products?category=${child._id}`} style={{ fontSize: 15, textDecoration: 'none', color: '#000' }}>
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
             ))}
             {!user && (
               <Link to="/auth" className="btn-primary" style={{ display: 'block', textAlign: 'center', width: '100%', padding: '16px 0', textDecoration: 'none' }}>
                 LOG IN
               </Link>
             )}
          </div>
        )}
      </header>
    </>
  );
}
