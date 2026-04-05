import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { authAPI } from '../api';

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ username: '', password: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login({ username: form.username, password: form.password });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Sai tên đăng nhập hoặc mật khẩu');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authAPI.register(form);
      setSuccess('Đăng ký thành công! Vui lòng đăng nhập.');
      setTab('login');
      setForm({ ...form, email: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (t) => {
    setTab(t);
    setError('');
    setSuccess('');
  };

  return (
    <div className="auth-page">
      {/* ===== LEFT – Editorial Fashion Image ===== */}
      <div 
        className="auth-image-panel" 
        style={{ 
          flex: '1.2', 
          position: 'relative', 
          overflow: 'hidden',
          background: '#000'
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80"
          alt="Nextgen Premium Fashion"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
        />
        <div style={{ position: 'absolute', top: 40, left: 40 }}>
           <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: 24, fontWeight: 300, letterSpacing: '0.2em' }}>NEXTGEN</Link>
        </div>
        <div style={{ position: 'absolute', bottom: 60, left: 40, color: '#fff', maxWidth: 400 }}>
          <h2 className="font-serif" style={{ fontSize: 42, lineHeight: 1.1, marginBottom: 16, fontWeight: 400 }}>
            Elegance is an attitude.
          </h2>
          <p style={{ fontSize: 13, fontWeight: 300, letterSpacing: '0.05em', opacity: 0.8, lineHeight: 1.6 }}>
            Khám phá kỷ nguyên mới của thời trang tối giản và sang trọng.
          </p>
        </div>
      </div>

      {/* ===== RIGHT – Minimalist Form ===== */}
      <div style={{
        flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '60px 40px', background: '#fff'
      }}>
        <div style={{ width: '100%', maxWidth: 380 }} className="animate-fadeInUp">
          
          <div style={{ display: 'flex', gap: 32, marginBottom: 40, borderBottom: '1px solid #eee' }}>
            <button
               onClick={() => switchTab('login')}
               style={{
                 background: 'none', border: 'none', padding: '0 0 12px 0',
                 fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em',
                 fontWeight: tab === 'login' ? 600 : 400,
                 color: tab === 'login' ? '#000' : '#aaa',
                 borderBottom: tab === 'login' ? '2px solid #000' : '2px solid transparent',
                 cursor: 'pointer', transition: 'all 0.3s'
               }}
            >
              Sign In
            </button>
            <button
               onClick={() => switchTab('register')}
               style={{
                 background: 'none', border: 'none', padding: '0 0 12px 0',
                 fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em',
                 fontWeight: tab === 'register' ? 600 : 400,
                 color: tab === 'register' ? '#000' : '#aaa',
                 borderBottom: tab === 'register' ? '2px solid #000' : '2px solid transparent',
                 cursor: 'pointer', transition: 'all 0.3s'
               }}
            >
              Register
            </button>
          </div>

          <h1 className="font-serif" style={{ fontSize: 28, marginBottom: 32, color: '#000', fontWeight: 500 }}>
            {tab === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>

          {error && (
            <div style={{ marginBottom: 20, fontSize: 13, color: '#d93025', padding: '12px 0', borderBottom: '1px solid #fce8e6' }}>
               {error}
            </div>
          )}
          {success && (
            <div style={{ marginBottom: 20, fontSize: 13, color: '#188038', padding: '12px 0', borderBottom: '1px solid #e6f4ea' }}>
               {success}
            </div>
          )}

          {tab === 'login' && (
            <form onSubmit={handleLogin} className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  placeholder="Username"
                  className="input-field"
                />
              </div>
              <div>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Password"
                  className="input-field"
                />
              </div>
              <div style={{ textAlign: 'right' }}>
                <Link to="#" style={{ fontSize: 12, color: '#888', textDecoration: 'none' }}>
                  Forgot your password?
                </Link>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{
                  width: '100%', padding: '16px 0', marginTop: 16,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>
          )}

          {tab === 'register' && (
            <form onSubmit={handleRegister} className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  placeholder="Username"
                  className="input-field"
                />
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="Email"
                  className="input-field"
                />
              </div>
              <div>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Password (Min. 8 characters)"
                  className="input-field"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{
                  width: '100%', padding: '16px 0', marginTop: 16,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Creating...' : 'Register'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
