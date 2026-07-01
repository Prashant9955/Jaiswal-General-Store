import axios from "axios";

// Base URL of our Express backend
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ─── Request Interceptor ─────────────────────────────────────────────────────
// Automatically attach JWT token to every request if user is logged in
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// ─── Auth API calls ───────────────────────────────────────────────────────────
export const registerUser  = (data) => API.post("/auth/register", data);
export const loginUser     = (data) => API.post("/auth/login", data);

// ─── Product API calls ────────────────────────────────────────────────────────
export const fetchProducts    = (params) => API.get("/products", { params });
export const fetchProductById = (id)     => API.get(`/products/${id}`);
export const createProduct    = (data)   => API.post("/products", data);
export const updateProduct    = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct    = (id)     => API.delete(`/products/${id}`);

// ─── Order API calls ──────────────────────────────────────────────────────────
export const placeOrder       = (data) => API.post("/orders", data);
export const fetchMyOrders    = ()     => API.get("/orders/my");
export const fetchAllOrders   = ()     => API.get("/orders");
export const updateOrderStatus = (id, status) => API.put(`/orders/${id}/status`, { status });

export default API;
