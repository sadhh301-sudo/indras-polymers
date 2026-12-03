"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { useQuote } from "./QuoteContext";
import { companyInfo } from "../data/company";
import {
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  XIcon,
} from "./Icons";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Products", href: "/products" },
  { label: "Datasheets", href: "/product-details" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;
  const { selectedIds } = useQuote();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpenPath(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/products") {
      return pathname === "/products" || pathname.startsWith("/products/");
    }
    if (href === "/product-details") {
      return (
        pathname === "/product-details" || pathname === "/productDetails"
      );
    }
    return pathname === href;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#12100f]/95 text-white backdrop-blur-md">
      {/* Compact Utility Bar */}
      <div className="border-b border-white/[0.08] bg-[#0b0a09] px-5 py-2 text-xs text-white/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${companyInfo.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#00adee]"
            >
              <MailIcon className="h-3.5 w-3.5 text-[#00adee]" />
              <span>{companyInfo.email}</span>
            </a>
            <a
              href={companyInfo.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-[#00adee]"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#00adee]" />
              <span>{companyInfo.phones[0]}</span>
            </a>
          </div>
          <div className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPinIcon className="h-3.5 w-3.5 text-[#00adee]" />
            <span>{companyInfo.shortLocation} · Serving Southern India</span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5">
        <BrandLogo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-semibold tracking-wide transition ${
                  active
                    ? "text-[#00adee]"
                    : "text-white/90 hover:text-[#00adee]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#00adee]" />
                )}
              </Link>
            );
          })}

          <Link
            href="/quote"
            className={`ml-3 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              pathname === "/quote"
                ? "bg-white text-[#12100f]"
                : "bg-[#00adee] text-white hover:bg-white hover:text-[#12100f]"
            }`}
          >
            <span>Get a Quote</span>
            {selectedIds.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#12100f] px-1.5 font-mono text-[11px] font-bold text-[#00adee]">
                {selectedIds.length}
              </span>
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#00adee] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white"
          >
            <span>Quote</span>
            {selectedIds.length > 0 && (
              <span className="rounded bg-[#12100f] px-1.5 py-0.5 font-mono text-[10px] text-[#00adee]">
                {selectedIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() =>
              setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00adee]/60 text-[#00adee] transition hover:bg-[#00adee] hover:text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#12100f] px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className={`flex items-center justify-between border-l-2 px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "border-[#00adee] bg-[#00adee]/10 text-[#00adee]"
                      : "border-transparent text-white/90 hover:border-[#00adee]/50 hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/quote"
              onClick={() => setMenuOpenPath(null)}
              className="mt-2 flex items-center justify-between bg-[#00adee] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white"
            >
              <span>Get a Quote</span>
              {selectedIds.length > 0 && (
                <span className="bg-[#12100f] px-2 py-0.5 font-mono text-xs text-[#00adee]">
                  {selectedIds.length} selected
                </span>
              )}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
