import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/",
});

let handleSessionExpired = () => {};

export function onSessionExpired(handler) {
  handleSessionExpired = handler;
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const sentToken = error.config?.headers?.Authorization;

    if (status === 401 && sentToken) {
      handleSessionExpired();
    }

    return Promise.reject(error);
  }
);

export default api;
