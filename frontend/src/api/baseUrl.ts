export function getApiBaseUrl(): string {
  let base = import.meta.env.VITE_API_URL || "http://localhost:5130/api";
  if (!base.endsWith("/")) base += "/";
  return base;
}
