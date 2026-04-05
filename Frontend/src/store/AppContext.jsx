import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, cartAPI } from '../api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Lấy thông tin user khi có token
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.me()
        .then(res => setUser(res.data))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Lấy số lượng giỏ hàng
  useEffect(() => {
    if (user) {
      cartAPI.get()
        .then(res => setCartCount(res.data?.length || 0))
        .catch(() => {});
    } else {
      setCartCount(0);
    }
  }, [user]);

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    localStorage.setItem('token', res.data);
    const meRes = await authAPI.me();
    setUser(meRes.data);
    return meRes.data;
  };

  const logout = async () => {
    await authAPI.logout();
    localStorage.removeItem('token');
    setUser(null);
    setCartCount(0);
  };

  return (
    <AppContext.Provider value={{ user, setUser, cartCount, setCartCount, loading, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
