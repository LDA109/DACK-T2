import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI } from '../api';
import { useApp } from '../store/AppContext';
import { FiTrash2, FiArrowLeft } from 'react-icons/fi';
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
      .then(res => {
        setCartItems(res.data || []);
      })
      .catch(() => setCartItems([]))
      .finally(() => setLoading(false));

    productAPI.getAll({ limit: 4 }).then(r => setRelated(r.data)).catch(() => {});
  }, [user]);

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

  // Subtotal (giả lập vì cart chỉ lưu product ID)
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center">
      <div className="animate-spin w-8 h-8 border-2 border-black border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link to="/" className="hover:text-black flex items-center gap-1">
          <FiArrowLeft size={14} /> Home
        </Link>
        <span>/</span>
        <span className="text-black">Cart</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">🛍️</p>
          <h2 className="text-xl font-bold mb-2">Giỏ hàng trống</h2>
          <p className="text-gray-400 mb-6">Thêm sản phẩm vào giỏ để tiếp tục mua sắm</p>
          <Link to="/products" className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 inline-block">
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.length === cartItems.length && cartItems.length > 0}
                  onChange={toggleSelectAll}
                  className="rounded"
                />
                Chọn tất cả
              </label>
              {selected.length > 0 && (
                <button className="text-sm text-red-500 hover:text-red-700">
                  Xoá đã chọn ({selected.length})
                </button>
              )}
            </div>

            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:border-gray-200 transition">
                  <input
                    type="checkbox"
                    checked={selected.includes(index)}
                    onChange={() => toggleSelect(index)}
                    className="rounded flex-shrink-0"
                  />
                  {/* Product Image */}
                  <div className="w-20 h-24 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                    <img
                      src={item.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200'}
                      alt="product"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{item.title || 'Sản phẩm'}</p>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {item.price ? `${item.price.toLocaleString('vi-VN')}₫` : '-'}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">SL: {item.quantity || 1}</p>
                  </div>
                  {/* Delete */}
                  <button
                    onClick={() => handleRemove(item)}
                    className="text-gray-300 hover:text-red-500 transition flex-shrink-0"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-gray-50 rounded-3xl p-6 sticky top-24">
              <h2 className="font-bold text-lg mb-6">Tóm tắt đơn hàng</h2>

              <div className="flex justify-between text-sm mb-3">
                <span className="text-gray-500">Tạm tính</span>
                <span className="font-medium">{subtotal > 0 ? subtotal.toLocaleString('vi-VN') + '₫' : '---'}</span>
              </div>
              <div className="flex justify-between text-sm mb-6">
                <span className="text-gray-500">Phí vận chuyển</span>
                <span className="font-medium text-green-600">Miễn phí</span>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-2">Bạn có mã khuyến mãi?</p>
                <div className="flex gap-2">
                  <input
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                    placeholder="Nhập mã..."
                    className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-black"
                  />
                  <button className="px-4 py-2.5 bg-black text-white text-sm rounded-xl hover:bg-gray-800">
                    Áp dụng
                  </button>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-bold">
                  <span>Tổng cộng</span>
                  <span>{subtotal > 0 ? subtotal.toLocaleString('vi-VN') + '₫' : '---'}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition disabled:opacity-70"
              >
                {checkingOut ? 'Đang xử lý...' : 'Đặt hàng ngay'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* You might also like */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">You might also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
