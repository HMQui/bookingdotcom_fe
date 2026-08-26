"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useRouter } from "next/navigation";
import MainHeader from "../../../components/common/MainHeader";
import MainFooter from "../../../components/common/MainFooter";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isInitialized, isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isInitialized && isAuthenticated && user?.role === "Admin") {
      router.replace("/admin");
    }
  }, [isInitialized, isAuthenticated, user, router]);

  if (isInitialized && isAuthenticated && user?.role === "Admin") {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <div className="flex-1 flex flex-col md:flex-row lg:flex-col">
        <MainHeader />

        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1">{children}</main>
        </div>
      </div>

      <div className="w-full">
        <MainFooter />
      </div>
    </div>
  );
}
