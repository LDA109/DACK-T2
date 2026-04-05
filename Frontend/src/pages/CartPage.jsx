import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI } from '../api';
import { useApp } from '../store/AppContext';
import { FiTrash2, FiArrowLeft, FiPlus, FiMinus } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../api';

export default function CartPage() {
  const { user, setCartCount } = useApp();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [selected, setSelected] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    cartAPI.get()
      .then(res => setCartItems(res.data || []))
      .catch(() => setCartItems([]))
      .finally(() => setLoading(false));

    productAPI.getAll({ limit: 4 }).then(r => setRelated(r.data)).catch(() => {});
  }, [user, navigate]);

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selected.length === cartItems.length) setSelected([]);
    else setSelected(cartItems.map((_, i) => i));
  };

  const handleRemove = async (item) => {
    try {
      await cartAPI.decreaseItem({ product: item.product, quantity: item.quantity });
      const res = await cartAPI.get();
      setCartItems(res.data || []);
      setCartCount(res.data?.length || 0);
      setSelected([]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      await orderAPI.checkout();
      setCartItems([]);
      setCartCount(0);
      navigate('/orders');
    } catch (err) {
      alert('Lỗi checkout: ' + (err.response?.data?.message || 'Vui lòng thử lại'));
    } finally {
      setCheckingOut(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  if (loading) return (
    <div style={{ maxWidth: 1440, margin: '0 auto', padding: '100px 24px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 40, height: 40, border: '2px solid #f0f0f0', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 1440, margin: '0 auto', padding: '40px 24px', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{ padding: '0 0 40px', display: 'flex', gap: 12, alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#000' }}>
          <FiArrowLeft size={20} />
        </button>
        <div style={{ display: 'flex', gap: 8, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#888' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: '#000', fontWeight: 600 }}>Shopping Bag</span>
        </div>
      </div>

      <h1 className="font-serif" style={{ fontSize: 40, fontWeight: 400, color: '#000', marginBottom: 40 }}>Your Shopping Bag</h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0', border: '1px solid #eaeaea', background: '#fcfcfc' }}>
          <p style={{ fontSize: 13, letterSpacing: '0.05em', color: '#888', marginBottom: 24 }}>YOUR BAG IS CURRENTLY EMPTY.</p>
          <Link 
            to="/products" 
            className="btn-primary" 
            style={{ padding: '16px 40px', textDecoration: 'none', border: 'none', cursor: 'pointer' }}
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 60 }}>
          {/* Cart Items List */}
          <div style={{ flex: '1.8', minWidth: 320 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #000', paddingBottom: 16, marginBottom: 24 }}>
               <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}>
                 <input 
                   type="checkbox" 
                   checked={selected.length === cartItems.length && cartItems.length > 0} 
                   onChange={toggleSelectAll} 
                   style={{ width: 16, height: 16, accentColor: '#000' }}
                 />
                 Select All
               </label>
               {selected.length > 0 && (
                 <button style={{ background: 'none', border: 'none', color: '#d93025', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, cursor: 'pointer' }}>
                   Remove Selected
                 </button>
               )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {cartItems.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', borderBottom: '1px solid #eaeaea', paddingBottom: 24 }}>
                  <input 
                    type="checkbox" 
                    checked={selected.includes(index)} 
                    onChange={() => toggleSelect(index)} 
                    style={{ marginTop: 40, width: 16, height: 16, accentColor: '#000' }}
                  />
                  
                  {/* Image */}
                  <div style={{ width: 100, aspectRatio: '3/4', background: '#f5f5f5', flexShrink: 0 }}>
                    <img 
                      src={item.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400'} 
                      alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                  
                  {/* Info */}
                  <div style={{ flex: 1, paddingRight: 20 }}>
                     <h3 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.02em' }}>{item.title || 'Product Item'}</h3>
                     <p style={{ fontSize: 14, marginBottom: 16, color: '#000' }}>{item.price ? `${item.price.toLocaleString('vi-VN')}₫` : '0₫'}</p>
                     
                     <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                       <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', width: 100, justifyContent: 'space-between', padding: '8px 12px' }}>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><FiMinus size={12} /></button>
                          <span style={{ fontSize: 13, fontWeight: 500 }}>{item.quantity || 1}</span>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><FiPlus size={12} /></button>
                       </div>
                       
                       <button onClick={() => handleRemove(item)} style={{ background: 'none', border: 'none', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#888', textDecoration: 'underline', cursor: 'pointer' }}>
                         Remove
                       </button>
                     </div>
                  </div>
                  
                  {/* Total line price */}
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {((item.price || 0) * (item.quantity || 1)).toLocaleString('vi-VN')}₫
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout Summary */}
          <div style={{ flex: '1', minWidth: 320 }}>
            <div style={{ background: '#fcfcfc', border: '1px solid #eaeaea', padding: 40, position: 'sticky', top: 120 }}>
               <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 400, marginBottom: 32, borderBottom: '1px solid #000', paddingBottom: 16 }}>Order Summary</h2>
               
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 14 }}>
                 <span style={{ color: '#555' }}>Subtotal</span>
                 <span>{subtotal.toLocaleString('vi-VN')}₫</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32, fontSize: 14 }}>
                 <span style={{ color: '#555' }}>Shipping</span>
                 <span style={{ color: '#000' }}>Complimentary</span>
               </div>

               <div style={{ marginBottom: 32 }}>
                 <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 12 }}>Promo Code</p>
                 <div style={{ display: 'flex' }}>
                   <input
                     value={promoCode}
                     onChange={e => setPromoCode(e.target.value)}
                     placeholder="Enter code"
                     style={{ flex: 1, padding: '12px 16px', border: '1px solid #ddd', borderRight: 'none', fontSize: 13, outline: 'none' }}
                   />
                   <button style={{ background: '#000', color: '#fff', border: 'none', padding: '0 24px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer' }}>
                     Apply
                   </button>
                 </div>
               </div>

               <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: 24, marginBottom: 32, fontSize: 18, fontWeight: 600 }}>
                 <span>Total</span>
                 <span>{subtotal.toLocaleString('vi-VN')}₫</span>
               </div>

               <button
                 onClick={handleCheckout}
                 disabled={checkingOut || cartItems.length === 0}
                 className="btn-primary"
                 style={{
                   width: '100%', padding: '18px 0', fontSize: 13, border: 'none',
                   cursor: checkingOut ? 'wait' : 'pointer', opacity: checkingOut ? 0.7 : 1
                 }}
               >
                 {checkingOut ? 'PROCESSING...' : 'PROCEED TO CHECKOUT'}
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Suggested Products */}
      {related.length > 0 && (
        <section style={{ marginTop: 120, borderTop: '1px solid #000', paddingTop: 40, marginBottom: 80 }}>
          <h2 className="font-serif" style={{ fontSize: 32, fontWeight: 400, marginBottom: 40 }}>Complete the Look</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px 24px' }}>
            {related.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
