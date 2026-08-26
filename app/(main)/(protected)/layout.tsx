"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useRouter } from "next/navigation";
import MainHeader from "../../../components/common/MainHeader";
import MainFooter from "../../../components/common/MainHeader";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isInitialized, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isInitialized, isAuthenticated, router]);

  if (!isInitialized || !isAuthenticated) {
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-col min-h-screen bg-black">
      <MainHeader />

      <div className="flex-1 flex flex-col">
        <main className="flex-1">{children}</main>
      </div>

      <div className="w-full">
        <MainFooter />
      </div>
    </div>
  );
}
