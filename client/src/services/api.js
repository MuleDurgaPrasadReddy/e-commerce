const API_BASE = '/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

export const api = {
  // Auth
  register: (userData) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    }).then(handleResponse),

  login: (credentials) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }).then(handleResponse),

  getProfile: () =>
    fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/products${query ? `?${query}` : ''}`).then(
      handleResponse
    );
  },

  getProductById: (id) =>
    fetch(`${API_BASE}/products/${id}`).then(handleResponse),

  createProduct: (productData) =>
    fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    }).then(handleResponse),

  updateProduct: (id, productData) =>
    fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    }).then(handleResponse),

  deleteProduct: (id) =>
    fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then(handleResponse),

  // Orders
  createOrder: (orderData) =>
    fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(orderData),
    }).then(handleResponse),

  getMyOrders: () =>
    fetch(`${API_BASE}/orders/myorders`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  getOrderById: (id) =>
    fetch(`${API_BASE}/orders/${id}`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  getAllOrders: () =>
    fetch(`${API_BASE}/orders`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  updateOrderStatus: (id, status) =>
    fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    }).then(handleResponse),

  // Seed
  seedDatabase: () =>
    fetch(`${API_BASE}/seed`, {
      method: 'POST',
    }).then(handleResponse),
};
