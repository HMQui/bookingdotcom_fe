"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CloseIcon from "@/components/icons/message_conservation/CloseIcon";
import MenuDotsIcon from "@/components/icons/essentials/MenuDotsIcon";
import { useAuthStore } from "@/stores/useAuthStore";
import Image from "next/image";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Shows", href: "/shows" },
  { name: "Concerts", href: "/concerts" },
  { name: "Sports", href: "/sports" },
  { name: "Festivals", href: "/festivals" },
];

const Logo = () => (
  <div className="text-primary-500 text-3xl md:text-4xl lg:text-5xl font-normal font-['Lobster'] transition-all">
    BDC
  </div>
);

export default function MainHeader() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { isInitialized, isAuthenticated, user, clearAuth } = useAuthStore();

  const isActiveNavItem = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="hidden lg:flex w-full px-28 py-4 justify-between items-center bg-neutral-950">
        <Logo />
        <nav className="flex justify-start items-center gap-10">
          {navigationItems.map(({ name, href }) => {
            const active = isActiveNavItem(href);

            return (
              <Link
                key={href}
                href={href}
                className={`text-lg font-normal font-['Inter'] transition-colors ${
                  active ? "text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="flex justify-start items-center gap-4">
          {!isInitialized ? (
            <div className="w-10 h-10 rounded-full bg-neutral-800 animate-pulse border border-neutral-700" />
          ) : isAuthenticated ? (
            <Image
              src={user?.avatarUrl ?? "/images/default-avatar.png"}
              alt="User Avatar"
              width={38}
              height={38}
              className="w-10 h-10 rounded-full object-cover border border-neutral-700"
            />
          ) : (
            <>
              <Link
                href="/login"
                className="h-10 px-6 bg-transparent hover:bg-neutral-800 transition-colors rounded-lg flex justify-center items-center"
              >
                <span className="text-white text-base font-normal font-['Inter'] leading-5">
                  Login
                </span>
              </Link>
              <Link
                href="/signup"
                className="h-10 px-6 bg-primary-500 hover:bg-primary-600 transition-colors rounded-lg flex justify-center items-center"
              >
                <span className="text-white text-base font-normal font-['Inter'] leading-5">
                  Signup
                </span>
              </Link>
            </>
          )}
        </div>
      </header>

      <div className="flex md:hidden w-full px-6 py-4 justify-between items-center bg-neutral-900">
        <Logo />
        <div className="flex items-center gap-4">
          {!isInitialized ? (
            <div className="w-8 h-8 rounded-full bg-neutral-800 animate-pulse border border-neutral-700" />
          ) : (
            isAuthenticated && (
              <Image
                src={user?.avatarUrl ?? "/images/default-avatar.png"}
                alt="User Avatar"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover border border-neutral-700"
              />
            )
          )}
          <button
            onClick={() => setIsMobileOpen(true)}
            className="text-white p-2"
          >
            <MenuDotsIcon />
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-60 h-full p-4 bg-neutral-900 flex flex-col justify-between transition-transform duration-300 md:relative md:translate-x-0 lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-start items-start gap-8 w-full">
          <div className="w-full pb-4 border-b border-stone-900 flex justify-between items-center">
            <div className="flex-1 text-center flex justify-center">
              <Logo />
            </div>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden text-white ml-2 p-1"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex flex-col justify-start items-start gap-6 w-full">
            <div className="flex flex-col justify-start items-start gap-2 w-full">
              {navigationItems.map(({ name, href }) => {
                const active = isActiveNavItem(href);

                return (
                  <Link
                    key={`${href}-mobile`}
                    href={href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`h-10 px-4 py-2 flex items-center w-full rounded-lg transition-colors ${
                      active
                        ? "linear-to-t from-primary-500/25 to-zinc-900/0 border-l-4 border-primary-400 text-primary-400"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="text-base font-normal font-['Inter']">
                      {name}
                    </span>
                  </Link>
                );
              })}
              {!isInitialized
                ? null
                : isAuthenticated && (
                    <>
                      <div className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors">
                        <span className="text-white text-base font-normal font-['Inter']">
                          Personal info
                        </span>
                      </div>
                      <div className="h-10 px-4 py-2 linear-to-t from-primary-500/25 to-zinc-900/0 border-l-4 border-primary-400 flex items-center w-full cursor-pointer">
                        <span className="text-primary-400 text-base font-normal font-['Inter']">
                          Payment
                        </span>
                      </div>
                      <div className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors">
                        <span className="text-white text-base font-normal font-['Inter']">
                          Notification
                        </span>
                      </div>
                    </>
                  )}
            </div>

            <div className="flex flex-col justify-start items-start gap-4 w-full">
              <div className="w-full h-px bg-stone-900"></div>
              <div className="flex flex-col justify-start items-start gap-2 w-full">
                <div className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors">
                  <span className="text-white text-base font-normal font-['Inter']">
                    Setting
                  </span>
                </div>
                {!isInitialized ? (
                  <div className="h-10 w-full bg-neutral-800 animate-pulse rounded-lg" />
                ) : isAuthenticated ? (
                  <div
                    onClick={() => {
                      clearAuth();
                      setIsMobileOpen(false);
                    }}
                    className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <span className="text-white text-base font-normal font-['Inter']">
                      Log out
                    </span>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <span className="text-white text-base font-normal font-['Inter']">
                        Login
                      </span>
                    </Link>
                    <Link
                      href="/signup"
                      className="h-10 px-4 py-2 flex items-center w-full cursor-pointer hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <span className="text-white text-base font-normal font-['Inter']">
                        Signup
                      </span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
