"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { api } from "@/app/api/axios.conf";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isInitialized, setAuth, clearAuth } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await api.get("/auth/me");
        const authenticatedUser = response.data?.data?.user;

        if (authenticatedUser) {
          setAuth(authenticatedUser);
        } else {
          clearAuth();
        }
      } catch {
        clearAuth();
      }
    };

    if (!isInitialized) {
      initAuth();
    }
  }, [isInitialized, setAuth, clearAuth]);

  return <>{children}</>;
}
