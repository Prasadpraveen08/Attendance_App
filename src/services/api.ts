import axios from "axios";

// ==========================================
// AXIOS INSTANCE
// ==========================================
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, // Important if using cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================================
// REQUEST INTERCEPTOR
// Automatically attach JWT token
// ==========================================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==========================================
// RESPONSE INTERCEPTOR (Optional but Recommended)
// Auto logout if token expired
// ==========================================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default API;