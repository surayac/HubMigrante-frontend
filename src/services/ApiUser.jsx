import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/",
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

    // The backend answers 403, not 401, when the token has expired.
    if ((status === 401 || status === 403) && sentToken) {
      handleSessionExpired();
    }

    return Promise.reject(error);
  }
);

export default api;
