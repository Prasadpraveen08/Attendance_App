import axios from "axios";

// ======================================================
// 🌍 BASE URL CONFIG
// ======================================================
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ======================================================
// 🚀 AXIOS INSTANCE
// ======================================================
const API = axios.create({
  baseURL: BASE_URL,
  withCredentials: false, // change to true only if using cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================================
// 🔐 REQUEST INTERCEPTOR (Attach Token)
// ======================================================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ======================================================
// ❌ RESPONSE INTERCEPTOR (Global Error Handling)
// ======================================================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Auto logout if token expired
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");

      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default API;