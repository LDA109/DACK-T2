import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productAPI, cartAPI } from '../api';
import { useApp } from '../store/AppContext';
import { FiArrowLeft, FiPlus, FiMinus, FiHeart, FiShoppingBag, FiTruck, FiRefreshCcw } from 'react-icons/fi';
import { FALLBACK_PRODUCTS } from '../data/fallback';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, cartCount, setCartCount } = useApp();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    // Thử load từ API
    productAPI.getById(id)
      .then(res => {
        setProduct(res.data);
        setActiveImg(0);
        setLoading(false);
      })
      .catch(() => {
        // Nếu API lỗi (hoặc ID fallback), tìm kiếm trong FALLBACK_PRODUCTS
        const fallback = FALLBACK_PRODUCTS.find(p => p._id === id);
        if (fallback) {
          setProduct({
            ...fallback,
            description: "Chất liệu cotton hữu cơ tinh khiết, mềm mịn và thân thiện với làn da. Đường may tinh xảo đem lại phom dáng chuẩn mực, mang đến cảm giác thoải mái suốt cả ngày dài. Thiết kế thanh lịch, dễ dàng kết hợp cùng nhiều phong cách khác nhau."
          });
          setActiveImg(0);
          setLoading(false);
        } else {
          // Hoàn toàn không tìm thấy
          navigate('/products');
        }
      });
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!user) return navigate('/auth');
    setAddingToCart(true);
    
    // Xử lý fallback data giả vờ thành công
    if (product._id?.startsWith('p')) {
      setTimeout(() => {
        setAddingToCart(false);
        // Không thể gọi API vì id là ảo, chỉ flash toast/alert (trong code này ta gán cứng timeout)
      }, 800);
      return;
    }

    try {
      await cartAPI.addItem({ product: id, quantity });
      setCartCount(cartCount + quantity);
    } catch (err) {
      console.error(err);
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading || !product) {
    return (
      <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 40, border: '2px solid #f0f0f0', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const images = product.images?.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1000'];

  const realPrice = product.price || 0;

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 1440, margin: '0 auto', padding: '0 24px', minHeight: '100vh' }}>
      {/* ===== BREADCRUMB ===== */}
      <div style={{ padding: '32px 0 24px', display: 'flex', gap: 12, alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#000' }}>
          <FiArrowLeft size={20} />
        </button>
        <div style={{ display: 'flex', gap: 8, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#888' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link to="/products" style={{ color: 'inherit', textDecoration: 'none' }}>Products</Link>
          <span>/</span>
          <span style={{ color: '#000', fontWeight: 600 }}>{product.category?.name || 'Item'}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 60, paddingBottom: 100 }}>
        
        {/* ===== LEFT: IMAGES (Editorial style) ===== */}
        <div style={{ flex: '1.2', minWidth: 320 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div style={{ width: 80, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      width: '100%', aspectRatio: '3/4', padding: 0,
                      border: i === activeImg ? '1px solid #000' : '1px solid transparent',
                      background: 'none', cursor: 'pointer', overflow: 'hidden'
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
            
            {/* Main Image */}
            <div style={{ flex: 1, position: 'relative', background: '#f5f5f5' }}>
              <img 
                src={images[activeImg]} 
                alt={product.title} 
                style={{ width: '100%', height: 'auto', minHeight: 600, objectFit: 'cover', display: 'block' }} 
              />
            </div>
          </div>
        </div>

        {/* ===== RIGHT: INFO ===== */}
        <div style={{ flex: '0.8', minWidth: 320, paddingTop: 20 }}>
          
          <h1 className="font-serif" style={{ fontSize: 40, lineHeight: 1.1, fontWeight: 400, color: '#000', marginBottom: 16 }}>
            {product.title}
          </h1>
          
          <p style={{ fontSize: 22, fontWeight: 300, color: '#000', marginBottom: 40, letterSpacing: '0.05em' }}>
            {realPrice.toLocaleString('vi-VN')} VND
          </p>

          {/* Description */}
          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: '#555', fontWeight: 300 }}>
              {product.description || "Thiết kế tối giản và hiện đại. Phù hợp cho mọi hoạt động trong ngày, từ công sở đến những buổi tiệc tối."}
            </p>
          </div>

          {/* Size Selection */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Select Size</span>
              <button style={{ background: 'none', border: 'none', fontSize: 11, textDecoration: 'underline', color: '#888', cursor: 'pointer' }}>Size Guide</button>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {SIZES.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  style={{
                    width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: selectedSize === s ? '1px solid #000' : '1px solid #e0e0e0',
                    background: selectedSize === s ? '#000' : '#fff',
                    color: selectedSize === s ? '#fff' : '#000',
                    fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
                    fontWeight: selectedSize === s ? 600 : 400
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 40 }}>
            {/* Quantity */}
            <div style={{ 
              display: 'flex', alignItems: 'center', border: '1px solid #e0e0e0', 
              width: 120, justifyContent: 'space-between', padding: '0 16px' 
            }}>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '16px 0', color: '#000' }}><FiMinus size={14} /></button>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '16px 0', color: '#000' }}><FiPlus size={14} /></button>
            </div>

            {/* Add to Cart */}
            <button 
              onClick={handleAddToCart}
              disabled={addingToCart}
              className="btn-primary"
              style={{
                flex: 1, border: 'none', cursor: addingToCart ? 'wait' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                opacity: addingToCart ? 0.7 : 1
              }}
            >
              <FiShoppingBag size={16} />
              {addingToCart ? 'ADDING...' : 'ADD TO BAG'}
            </button>
            
            {/* Wishlist */}
            <button 
              onClick={() => setLiked(!liked)}
              style={{
                width: 56, display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid #e0e0e0', background: '#fff', cursor: 'pointer',
                color: liked ? '#ef4444' : '#000', transition: 'all 0.2s'
              }}
            >
              <FiHeart size={18} fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Core Info */}
          <div style={{ borderTop: '1px solid #eee', paddingTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
             <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <FiTruck size={20} color="#555" style={{ marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Miễn phí giao hàng</p>
                  <p style={{ fontSize: 13, color: '#888', lineHeight: 1.5 }}>Áp dụng cho mọi đơn hàng từ 1,000,000 VND. Thay đổi trong 3-5 ngày làm việc.</p>
                </div>
             </div>
             <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <FiRefreshCcw size={20} color="#555" style={{ marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Đổi trả miễn phí 30 ngày</p>
                  <p style={{ fontSize: 13, color: '#888', lineHeight: 1.5 }}>Dễ dàng đổi mẫu mã hoặc kích thước tại bất kỳ cửa hàng Nextgen nào trên toàn quốc.</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
