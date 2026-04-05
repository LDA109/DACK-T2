import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
});

// Tự động đính token vào mỗi request nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Xuất các hàm gọi API theo từng module
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
};

export const categoryAPI = {
  getTree: () => api.get('/categories/tree'),
  getAll: () => api.get('/categories'),
};

export const cartAPI = {
  get: () => api.get('/carts'),
  addItem: (data) => api.post('/carts/add-items', data),
  decreaseItem: (data) => api.post('/carts/decrease-items', data),
};

export const orderAPI = {
  checkout: () => api.post('/orders/checkout'),
  myOrders: () => api.get('/orders/my-orders'),
};

export default api;
