import { create } from "zustand";

export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  avatarUrl: string;
  role: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  setAuth: (user: User) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,

  setAuth: (user) => set({ user, isAuthenticated: true, isInitialized: true }),
  clearAuth: () =>
    set({ user: null, isAuthenticated: false, isInitialized: true }),
}));
