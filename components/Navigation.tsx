"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const navLinks = [
  { label: "History", href: "#history" },
  { label: "Spiritual", href: "#cultural" },
  { label: "Explore", href: "#unexplored" },
  { label: "Gallery", href: "#gallery" },
  { label: "Guides", href: "#guides" },
  { label: "Blog", href: "#blog" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, setShowAuth, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl font-bold text-accent">
          Kashi
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}

          <div className="ml-2 h-5 w-px bg-border" />

          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                  {user.name.charAt(0)}
                </span>
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="rounded-lg border border-border px-3 py-1.5 text-xs text-foreground/50 transition-colors hover:border-red-500/30 hover:text-red-400"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAuth("login")}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                Sign In
              </button>
              <button
                onClick={() => setShowAuth("register")}
                className="rounded-lg bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-0.5 w-6 bg-foreground transition-transform duration-300 ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-foreground transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-foreground transition-transform duration-300 ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 bg-background/95 px-6 pb-6 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}

          <div className="h-px bg-border" />

          {user ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                Dashboard
              </Link>
              <button
                onClick={() => { logout(); setMobileOpen(false); }}
                className="w-fit text-sm text-foreground/50 transition-colors hover:text-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => { setShowAuth("login"); setMobileOpen(false); }}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                Sign In
              </button>
              <button
                onClick={() => { setShowAuth("register"); setMobileOpen(false); }}
                className="rounded-lg bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
