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

// Use localhost in development, public backend in production
const API_URL = import.meta.env.DEV
  ? "http://localhost:3001"                // Local backend
  : "https://ecom-backend.onrender.com/api"; // Add /api if your deployed backend uses it

const api = axios.create({
  baseURL: API_URL,
});

// -------------------- PRODUCTS --------------------
export const productAPI = {
  getAll: () => api.get("/products"),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (categoryId) => api.get(`/products?categoryId=${categoryId}`),
  update: (id, data) => api.patch(`/products/${id}`, data),
  create: (data) => api.post("/products", data),
  delete: (id) => api.delete(`/products/${id}`),
};

// -------------------- CATEGORIES --------------------
export const categoryAPI = {
  getAll: () => api.get("/categories"),
};

// -------------------- USERS --------------------
export const userAPI = {
  get: (userId) => api.get(`/users?id=${userId}`),
  create: (data) => api.post("/users", data),
  update: (userId, data) => api.patch(`/users/${userId}`, data),
};

// -------------------- CART --------------------
export const cartAPI = {
  getByUser: (userId) => api.get(`/carts?userId=${userId}`),
  add: (data) => api.post("/carts", data),
  update: (id, data) => api.patch(`/carts/${id}`, data),
  delete: (id) => api.delete(`/carts/${id}`),
};

// -------------------- WISHLIST --------------------
export const wishlistAPI = {
  getByUser: (userId) => api.get(`/wishlists?userId=${userId}`),
  add: (data) => api.post("/wishlists", data),
  delete: (id) => api.delete(`/wishlists/${id}`),
};

// -------------------- ORDERS --------------------
export const orderAPI = {
  getAll: () => api.get("/orders"),
  getByUser: (userId) => api.get(`/orders?userId=${userId}`),
  create: (data) => api.post("/orders", data),
  update: (id, data) => api.patch(`/orders/${id}`, data),
  cancel: (id) => api.patch(`/orders/${id}`, { status: "Cancelled" }),
};

export default api;
