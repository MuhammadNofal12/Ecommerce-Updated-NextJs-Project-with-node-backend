import axios from "axios";

// Backend API base URL
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

// Axios instance
const API = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// ==========================================
// PRODUCT APIs
// ==========================================

// Get all products
export const getProducts = async () => {
  const response = await API.get("/products");

  return response.data;
};

// Get flash deal products
export const getFlashDeals = async () => {
  const response = await API.get("/products/flash-deals");

  return response.data;
};

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default API;
