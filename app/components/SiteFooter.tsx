"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { companyInfo } from "../data/company";
import { ArrowUpIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Product Catalog", href: "/products" },
  { label: "Grades & Datasheets", href: "/product-details" },
  { label: "Request a Quote", href: "/quote" },
  { label: "Contact", href: "/contact" },
];

const polymerFamilies = [
  { label: "PP Homopolymers", href: "/products?grade=PP" },
  { label: "PP Copolymers (PPCP)", href: "/products?grade=PPCP" },
  { label: "HDPE Resins", href: "/products?grade=HDPE" },
  { label: "LDPE Resins", href: "/products?grade=LDPE" },
  { label: "LLDPE Resins", href: "/products?grade=LLDPE" },
  { label: "Masterbatches & Compounds", href: "/products?category=Masterbatch" },
];

export function SiteFooter() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowScrollTop(window.scrollY > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#12100f] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 md:pt-20">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* About Widget */}
            <div className="lg:col-span-4">
              <BrandLogo />
              <p className="mt-5 text-sm leading-7 text-white/70">
                {companyInfo.summary}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 border border-[#00adee]/30 bg-[#00adee]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#00adee]">
                Reliance Industries Limited · Madras Region Partner
              </div>
            </div>

            {/* Links Widget */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00adee]">
                Navigation
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/75">
                {footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition hover:text-[#00adee]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Polymer Families */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00adee]">
                Polymer Families
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/75">
                {polymerFamilies.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition hover:text-[#00adee]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Widget */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00adee]">
                Contact
              </h3>
              <div className="mt-5 space-y-4 text-sm text-white/75">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00adee]" />
                  <span>{companyInfo.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00adee]" />
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="transition hover:text-[#00adee]"
                  >
                    {companyInfo.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00adee]" />
                  <div className="space-y-1">
                    <a
                      href={companyInfo.primaryPhoneHref}
                      className="block transition hover:text-[#00adee]"
                    >
                      {companyInfo.phones[0]}
                    </a>
                    <a
                      href={companyInfo.secondaryPhoneHref}
                      className="block transition hover:text-[#00adee]"
                    >
                      {companyInfo.phones[1]}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#0b0a09] px-5 py-5 text-xs text-white/60">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© Copyright 2026 Indras Polymers. All Rights Reserved.</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              Coimbatore · Southern India Polymer Supply
            </p>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-24 right-5 z-30 flex h-11 w-11 items-center justify-center border border-[#00adee]/50 bg-[#12100f]/90 text-[#00adee] shadow-lg backdrop-blur transition hover:bg-[#00adee] hover:text-white sm:bottom-6"
        >
          <ArrowUpIcon className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
