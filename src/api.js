import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const isPublicAuthEndpoint =
    config.url?.includes("/api/auth/login") ||
    config.url?.includes("/api/auth/register");

  if (!isPublicAuthEndpoint) {
    const token = localStorage.getItem("course_platform_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } else {
    // Do not send a stale JWT with login or registration.
    delete config.headers.Authorization;
  }

  return config;
});

export default api;