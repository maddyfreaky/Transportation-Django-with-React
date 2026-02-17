import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const url = originalRequest?.url || "";

    // ❌ NEVER try refresh for these endpoints
    const skipRefreshUrls = ["/login/", "/logout/", "/refresh/", "/me/"];

    if (
      status === 401 &&
      !originalRequest._retry &&
      !skipRefreshUrls.some((path) => url.includes(path))
    ) {
      originalRequest._retry = true;

      try {
        await api.post("/refresh/");
        return api(originalRequest);
      } catch (err) {
        // refresh failed → hard logout
        window.location.href = "/";
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
