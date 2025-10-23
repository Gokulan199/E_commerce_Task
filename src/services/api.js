// import axios from "axios";

// // ❌ Localhost (works only locally)
// const API_URL = "http://localhost:3001";

// // ✅ Public deployed backend URL (works in hosted site)
// // const API_URL = "https://ecom-backend.onrender.com";


// const api = axios.create({
//   baseURL: API_URL,
// });

// // -------------------- PRODUCTS --------------------
// export const productAPI = {
//   getAll: () => api.get("/products"),
//   getById: (id) => api.get(`/products/${id}`),
//   getByCategory: (categoryId) => api.get(`/products?categoryId=${categoryId}`),
//   update: (id, data) => api.patch(`/products/${id}`, data),
//   create: (data) => api.post("/products", data),
//   delete: (id) => api.delete(`/products/${id}`),
// };

// // -------------------- CATEGORIES --------------------
// export const categoryAPI = {
//   getAll: () => api.get("/categories"),
// };

// // -------------------- USERS --------------------
// export const userAPI = {
//   get: (userId) => api.get(`/users?id=${userId}`),
//   create: (data) => api.post("/users", data),
//   update: (userId, data) => api.patch(`/users/${userId}`, data),
// };

// // -------------------- CART --------------------
// export const cartAPI = {
//   getByUser: (userId) => api.get(`/carts?userId=${userId}`),
//   add: (data) => api.post("/carts", data),
//   update: (id, data) => api.patch(`/carts/${id}`, data),
//   delete: (id) => api.delete(`/carts/${id}`),
// };

// // -------------------- WISHLIST --------------------
// export const wishlistAPI = {
//   getByUser: (userId) => api.get(`/wishlists?userId=${userId}`),
//   add: (data) => api.post("/wishlists", data),
//   delete: (id) => api.delete(`/wishlists/${id}`),
// };

// // -------------------- ORDERS --------------------
// export const orderAPI = {
//   getAll: () => api.get("/orders"),
//   getByUser: (userId) => api.get(`/orders?userId=${userId}`),
//   create: (data) => api.post("/orders", data),

//   // generic update (patch)
//   update: (id, data) => api.patch(`/orders/${id}`, data),

//   // explicit cancel helper for clarity
//   cancel: (id) => api.patch(`/orders/${id}`, { status: "Cancelled" }),
// };

// export default api;


import axios from "axios";

// prefer VITE_API_URL (set in environment for production), otherwise use DEV localhost
// In Vite, import.meta.env.VITE_API_URL is available if you set it in .env or in the host env
const PROD_API = import.meta.env.VITE_API_URL || "https://ecom-backend.onrender.com";
const API_URL = import.meta.env.DEV ? "http://localhost:3001" : PROD_API;

const api = axios.create({
  baseURL: API_URL,
  // optional: timeout: 10000
});

export const productAPI = {
  getAll: () => api.get("/products"),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (categoryId) => api.get(`/products?categoryId=${categoryId}`),
  update: (id, data) => api.patch(`/products/${id}`, data),
  create: (data) => api.post("/products", data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const categoryAPI = {
  getAll: () => api.get("/categories"),
};

export const userAPI = {
  get: (userId) => api.get(`/users?id=${userId}`),
  create: (data) => api.post("/users", data),
  update: (userId, data) => api.patch(`/users/${userId}`, data),
};

export const cartAPI = {
  getByUser: (userId) => api.get(`/carts?userId=${userId}`),
  add: (data) => api.post("/carts", data),
  update: (id, data) => api.patch(`/carts/${id}`, data),
  delete: (id) => api.delete(`/carts/${id}`),
};

export const wishlistAPI = {
  getByUser: (userId) => api.get(`/wishlists?userId=${userId}`),
  add: (data) => api.post("/wishlists", data),
  delete: (id) => api.delete(`/wishlists/${id}`),
};

export const orderAPI = {
  getAll: () => api.get("/orders"),
  getByUser: (userId) => api.get(`/orders?userId=${userId}`),
  create: (data) => api.post("/orders", data),
  update: (id, data) => api.patch(`/orders/${id}`, data),
  cancel: (id) => api.patch(`/orders/${id}`, { status: "Cancelled" }),
};

export default api;
