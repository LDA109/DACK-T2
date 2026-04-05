import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiMenu, FiX, FiChevronDown, FiUser } from 'react-icons/fi';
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
  const searchRef = useRef(null);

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
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center gap-6">
          {/* Hamburger mobile */}
          <button
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-[17px] tracking-tight flex-shrink-0 text-black">
            <span className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white text-xs font-black leading-none">N</span>
            Nextgen
          </Link>

          {/* Desktop Category Nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1">
            {categories.map((cat) => (
              <div
                key={cat._id}
                className="relative"
                onMouseEnter={() => setActiveDropdown(cat._id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-lg text-gray-700 hover:text-black hover:bg-gray-50 transition">
                  {cat.name}
                  <FiChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${activeDropdown === cat._id ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown */}
                {activeDropdown === cat._id && cat.children?.length > 0 && (
                  <div className="absolute top-full left-0 pt-1">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 py-2 min-w-[180px] overflow-hidden">
                      {cat.children.map((child) => (
                        <Link
                          key={child._id}
                          to={`/products?category=${child._id}`}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition group"
                        >
                          <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-black transition" />
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2">
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm sản phẩm..."
                  className="bg-transparent text-sm outline-none w-48"
                />
                <button type="submit" className="text-gray-500 hover:text-black">
                  <FiSearch size={16} />
                </button>
                <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-black">
                  <FiX size={16} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-full transition"
              >
                <FiSearch size={20} />
              </button>
            )}

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-full transition">
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            {user ? (
              <div className="relative group pl-1">
                <button className="w-9 h-9 rounded-full bg-gray-900 text-white text-sm font-bold uppercase flex items-center justify-center hover:bg-gray-700 transition">
                  {user.username?.[0]}
                </button>
                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 min-w-[160px] hidden group-hover:block">
                  <div className="px-4 py-2 border-b border-gray-50">
                    <p className="text-xs font-semibold text-gray-800">{user.username}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                  <Link to="/orders" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition">
                    Đơn hàng của tôi
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/auth"
                className="ml-1 text-sm font-semibold bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 active:scale-95 transition-all"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
            {categories.map((cat) => (
              <div key={cat._id}>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{cat.name}</p>
                <div className="grid grid-cols-2 gap-1">
                  {cat.children?.map((child) => (
                    <Link
                      key={child._id}
                      to={`/products?category=${child._id}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm py-2 px-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {!user && (
              <Link to="/auth" onClick={() => setMobileOpen(false)} className="block text-center w-full bg-black text-white py-3 rounded-full font-semibold text-sm mt-2">
                Đăng nhập / Đăng ký
              </Link>
            )}
          </div>
        )}
      </header>
    </>
  );
}
