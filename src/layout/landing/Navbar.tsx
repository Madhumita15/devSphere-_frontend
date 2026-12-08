
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";

import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

type NavbarProps = {
  user?: {
    name?: string;
    email?: string;
    profile_image?: string;
  };
  isAuthenticated: boolean;
  isLoading?: boolean;
  isError?: boolean;
  onLogout: () => void;
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Roles", href: "#roles" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = ({
  user,
  isAuthenticated,
  isLoading,
  isError,
  onLogout,
}: NavbarProps) => {
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const initials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
    : "U";

  const closeMobile = () => setMobileOpen(false);

  const handleMenuClick = (href: string) => {
    setActiveMenu(href);
    closeMobile();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => handleMenuClick("#home")}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg shadow-indigo-600/20">
            <Image
              height={30}
              width={30}
              src="/images/logo.png"
              alt="logo"
            />
          </div>

          <div>
            <p className="text-lg font-bold tracking-tight">
              Dev<span className="text-indigo-500">Sphere+</span>
            </p>

            <p className="text-[10px] tracking-widest text-muted-foreground">
              BUILD. MANAGE. DELIVER.
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeMenu === item.href;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveMenu(item.href)}
                className={`relative py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-indigo-500"
                    : "text-muted-foreground hover:text-indigo-500"
                }`}
              >
                {item.label}

                <span
                  className={`absolute -bottom-[2px] left-0 h-[2px] rounded-full bg-indigo-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {!isAuthenticated ? (
            <div className="hidden items-center gap-3 sm:flex">
              <button
                onClick={() => router.push("/login")}
                className="rounded-lg px-4 py-2 text-sm font-semibold transition hover:bg-muted"
              >
                Login
              </button>

              <button
                onClick={() => router.push("/register")}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Get Started
              </button>
            </div>
          ) : (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-full border border-border p-1.5 transition hover:border-indigo-500/50"
              >
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-indigo-600 text-sm font-bold text-white">
                  {user?.profile_image ? (
                    <Image
                      width={40}
                      height={40}
                      src={user.profile_image}
                      alt={user.name || "User"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                <ChevronDown
                  size={16}
                  className={`mr-1 text-muted-foreground transition ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {profileOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setProfileOpen(false)}
                  />

                  <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                    <div className="border-b border-border p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-600 font-bold text-white">
                          {user?.profile_image ? (
                            <Image
                              width={44}
                              height={44}
                              src={user.profile_image}
                              alt={user.name || "User"}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            initials
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">
                            {user?.name ||
                              (isLoading ? "Loading profile..." : "User")}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {user?.email ||
                              (isError ? "Profile unavailable" : "")}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-2">
                      <Link
                        href="/organizations"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition hover:bg-muted"
                      >
                        <LayoutDashboard
                          size={17}
                          className="text-indigo-500"
                        />
                        Go to Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          onLogout();
                        }}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-rose-500 transition hover:bg-rose-500/10"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition hover:border-indigo-500/50 hover:bg-indigo-500/5 lg:hidden"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="absolute left-0 right-0 top-[72px] border-b border-border bg-background/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">

            {/* MOBILE NAV LINKS */}
            {navItems.map((item) => {
              const isActive = activeMenu === item.href;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleMenuClick(item.href)}
                  className={`relative flex items-center justify-between rounded-lg border-l-[3px] px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-indigo-500 bg-indigo-500/10 text-indigo-500 shadow-sm shadow-indigo-500/5"
                      : "border-transparent text-muted-foreground hover:bg-muted hover:text-indigo-500"
                  }`}
                >
                  <span>{item.label}</span>

                  {isActive && (
                    <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                      <span className="size-1.5 rounded-full bg-indigo-500" />
                      Active
                    </span>
                  )}
                </a>
              );
            })}

            <div className="my-3 border-t border-border" />

            {isAuthenticated ? (
              <div className="space-y-3">

                {/* MOBILE USER PROFILE */}
                <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-3 py-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-600 font-bold text-white">
                    {user?.profile_image ? (
                      <Image
                        width={40}
                        height={40}
                        src={user.profile_image}
                        alt={user.name || "User"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {user?.name ||
                        (isLoading ? "Loading profile..." : "User")}
                    </p>

                    <p className="truncate text-xs text-muted-foreground">
                      {user?.email ||
                        (isError ? "Profile unavailable" : "")}
                    </p>
                  </div>
                </div>

                <Link
                  href="/organizations"
                  onClick={closeMobile}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-muted"
                >
                  <LayoutDashboard size={17} className="text-indigo-500" />
                  Go to Dashboard
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    onLogout();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-rose-500 transition hover:bg-rose-500/10"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={closeMobile}
                  className="rounded-lg border border-border px-4 py-3 text-center text-sm font-semibold transition hover:bg-muted"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={closeMobile}
                  className="rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
