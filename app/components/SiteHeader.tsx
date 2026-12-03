"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/products") {
      return pathname === "/products" || pathname === "/productDetails";
    }
    return pathname === href;
  }

  return (
    <header className="sticky top-0 z-50 bg-[#12100f] text-white">
      {/* Top Bar */}
      <div className="bg-[#12100f] px-5 py-3 text-[13px] text-[#a6a19c]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <a
            href="mailto:indraspolymer@yahoo.com"
            className="inline-flex items-center gap-2 transition hover:text-[#00adee]"
          >
            <span className="text-[#00adee]">✉</span>
            <span>indraspolymer@yahoo.com</span>
          </a>
          <a
            href="tel:9003652225"
            className="inline-flex items-center gap-2 transition hover:text-[#00adee]"
          >
            <span className="text-[#00adee]">☎</span>
            <span>+91 9003652225</span>
          </a>
          <span className="inline-flex items-center gap-2">
            <span className="text-[#00adee]">📍</span>
            <span>Coimbatore - 641001.</span>
          </span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="border-y border-white/[0.07] bg-[#12100f]">
        <div className="mx-auto flex min-h-[80px] max-w-7xl items-center justify-between px-5 py-3">
          <BrandLogo />

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 text-base font-bold transition ${
                    active
                      ? "border-[3px] border-[#00adee] text-white"
                      : "border-[3px] border-transparent text-white hover:text-[#00adee]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center border-2 border-[#00adee] text-2xl font-bold text-[#00adee] lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav className="border-b border-[#302e2c] bg-[#12100f] px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 text-base font-bold transition ${
                    active
                      ? "border-[3px] border-[#00adee] text-white"
                      : "border-b border-[#302e2c] text-white hover:text-[#00adee]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
