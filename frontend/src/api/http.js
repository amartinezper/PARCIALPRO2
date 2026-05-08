import axios from "axios";
import { AUTH_API_URL, CARWASH_API_URL } from "./config";

function createClient(baseURL) {
  const client = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  client.interceptors.request.use((config) => {
    const stored = localStorage.getItem("carwash_auth");
    if (stored) {
      const auth = JSON.parse(stored);
      if (auth.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
      }
    }
    return config;
  });

  return client;
}

export const authApi = createClient(AUTH_API_URL);
export const carwashApi = createClient(CARWASH_API_URL);

