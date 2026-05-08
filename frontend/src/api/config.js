const runtimeConfig = window.__APP_CONFIG__ || {};

export const AUTH_API_URL =
  runtimeConfig.VITE_AUTH_API_URL || import.meta.env.VITE_AUTH_API_URL || "http://localhost:8081";

export const CARWASH_API_URL =
  runtimeConfig.VITE_CARWASH_API_URL ||
  import.meta.env.VITE_CARWASH_API_URL ||
  "http://localhost:8082";

