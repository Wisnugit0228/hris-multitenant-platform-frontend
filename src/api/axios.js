import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true, // refresh token via cookie
});

/**
 * REQUEST INTERCEPTOR
 * Pasang access token ke header
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * RESPONSE INTERCEPTOR
 * Auto refresh token kalau 401
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Cegah infinite loop
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // 🔁 HIT REFRESH TOKEN
        const refreshRes = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/refresh-token`,
          { withCredentials: true },
        );

        const newAccessToken = refreshRes.data.data.access_token;

        // simpan token baru
        localStorage.setItem("accessToken", newAccessToken);

        // set ulang header
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // 🔁 RETRY REQUEST LAMA
        return api(originalRequest);
      } catch (refreshError) {
        // ❌ refresh token mati
        localStorage.removeItem("accessToken");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
