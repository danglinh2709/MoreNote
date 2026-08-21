import axios, { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from "axios";
import { getApiBaseUrl } from "@/api/baseUrl";
import { refreshAccessToken, TOKEN_KEY, clearStoredTokens } from "@/services/tokenRefresh";

const BASE_URL = getApiBaseUrl();

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    if (error.response?.status === 401 && original && !original._retry) {
      if (original.url?.includes("Auth/refresh") || original.url?.includes("Auth/login")) {
        return Promise.reject(error);
      }
      original._retry = true;
      try {
        const access = await refreshAccessToken();
        if (access) {
          original.headers.Authorization = `Bearer ${access}`;
          return apiClient(original);
        }
      } catch {
        /* fall through */
      }
      clearStoredTokens();
      if (typeof window !== "undefined" && !window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
