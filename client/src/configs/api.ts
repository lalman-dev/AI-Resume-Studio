import axios from "axios";
import { store } from "../app/store";
import { logout } from "../app/features/authSlice";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

const AUTH_ENDPOINT = /\/api\/users\/(login|register)$/;

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// An expired or revoked token should drop the session instead of leaving the
// user on a dashboard where every request fails.
api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      localStorage.getItem("token") &&
      !AUTH_ENDPOINT.test(error.config?.url ?? "")
    ) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  },
);

export default api;
