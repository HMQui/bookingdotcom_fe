import { api } from "../axios.conf";
import {
  InitiateRegistrationPayload,
  VerifyRegistrationEmailPayload,
  LoginPayload,
} from "./auth.types";

export const authApi = {
  initiateRegistration: async (payload: InitiateRegistrationPayload) => {
    const response = await api.post("/auth/registration", payload);
    return response.data;
  },

  verifySessionRegistration: async (token: string) => {
    const response = await api.get(
      `/auth/registration/verify-session?token=${token}`,
    );
    return response.data;
  },

  verifyEmailRegistration: async (payload: VerifyRegistrationEmailPayload) => {
    const response = await api.post("/auth/registration/verify-email", payload);
    return response.data;
  },

  login: async (payload: LoginPayload) => {
    const response = await api.post("/auth/login", payload);
    return response.data;
  },

  refresh: async () => {
    const response = await api.post("/auth/refresh", {});
    return response.data;
  },

  logout: async () => {
    const response = await api.delete("/auth/logout");
    return response.data;
  },

  logoutAll: async () => {
    const response = await api.delete("/auth/logout-all");
    return response.data;
  },

  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};
