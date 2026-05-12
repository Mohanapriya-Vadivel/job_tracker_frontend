import axios from "axios";

const api = axios.create({
  baseURL: "https://job-tracker-backend-x4sk.onrender.com/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  const isAuthRoute =
    config.url.includes("/auth/login") ||
    config.url.includes("/auth/register");

  if (token && !isAuthRoute) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;