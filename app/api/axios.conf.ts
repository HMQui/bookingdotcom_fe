import axios from "axios";
import type { AxiosResponse, AxiosInstance } from "axios";
import { useAuthStore } from "@/stores/useAuthStore";

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true,
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;
    const isAuthLoginRequest =
      originalRequest?.url === "/auth/login" ||
      originalRequest?.url === "/auth/logout" ||
      originalRequest?.url === "/auth/logout-all";

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/refresh" &&
      !isAuthLoginRequest
    ) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await api.post("/auth/refresh");
        const user = refreshResponse.data?.data?.user;

        if (user) {
          useAuthStore.getState().setAuth(user);
        }

        return api(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
