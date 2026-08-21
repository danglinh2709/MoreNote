import apiClient from "@/api/client";
import {
  TOKEN_KEY,
  REFRESH_KEY,
  clearStoredTokens,
} from "@/services/tokenRefresh";
import type { MeProfile } from "../types/authTypes";

export type { MeProfile };

export const authService = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await apiClient.post("Auth/login", credentials);
    const access = response.data?.accessToken ?? response.data?.token;
    if (access) localStorage.setItem(TOKEN_KEY, access);
    if (response.data?.refreshToken)
      localStorage.setItem(REFRESH_KEY, response.data.refreshToken);
    return response.data;
  },

  register: async (userData: {
    username: string;
    email: string;
    password: string;
  }) => {
    const response = await apiClient.post("Auth/register", userData);
    return response.data;
  },

  getMe: async (): Promise<MeProfile> => {
    const response = await apiClient.get("me");
    return response.data;
  },

  logout: async () => {
    try {
      const refresh = localStorage.getItem(REFRESH_KEY);
      await apiClient.post("Auth/logout", {
        refreshToken: refresh ?? undefined,
      });
    } catch {
      /* still clear locally */
    }
    clearStoredTokens();
  },

  clearSession: () => {
    clearStoredTokens();
  },

  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),
};
