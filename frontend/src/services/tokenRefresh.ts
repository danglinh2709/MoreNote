import axios from "axios";
import { getApiBaseUrl } from "@/api/baseUrl";

export const TOKEN_KEY = "token";
export const REFRESH_KEY = "refreshToken";

export async function refreshAccessToken(): Promise<string | null> {
  const refresh = localStorage.getItem(REFRESH_KEY);
  if (!refresh) return null;
  const base = getApiBaseUrl();
  const { data } = await axios.post(
    `${base}Auth/refresh`,
    { refreshToken: refresh },
    { headers: { "Content-Type": "application/json" } }
  );
  if (data?.accessToken) localStorage.setItem(TOKEN_KEY, data.accessToken);
  if (data?.refreshToken) localStorage.setItem(REFRESH_KEY, data.refreshToken);
  return data?.accessToken ?? null;
}

export function clearStoredTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}
