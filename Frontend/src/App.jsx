import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';

function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth - không cần Navbar */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Main layout */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/products" element={<Layout><ProductListPage /></Layout>} />
          <Route path="/products/:id" element={<Layout><ProductDetailPage /></Layout>} />
          <Route path="/cart" element={<Layout><CartPage /></Layout>} />

          {/* 404 */}
          <Route path="*" element={
            <Layout>
              <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <p className="text-8xl font-black text-gray-100 mb-4">404</p>
                <h2 className="text-2xl font-bold mb-2">Trang không tồn tại</h2>
                <p className="text-gray-400 mb-6">Trang bạn đang tìm kiếm không tồn tại.</p>
                <a href="/" className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800">
                  Về trang chủ
                </a>
              </div>
            </Layout>
          } />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
