"use client";

import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Products", href: "/products" },
  { label: "Polymers", href: "/productDetails" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <>
      <footer className="bg-[#12100f] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 md:pt-24">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {/* About Widget */}
            <div>
              <BrandLogo />
              <p className="mt-6 text-justify text-[15px] leading-7 text-[#9a9693]">
                We assist our customers to discover, plan and manage their
                production with wide range of grades &amp; ideas, by which they
                get to use the right material for the right product at the right
                production measure.
              </p>
            </div>

            {/* Links Widget */}
            <div>
              <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                LINKS
              </h3>
              <ul className="mt-6 space-y-3 text-[15px] text-[#9a9693]">
                {footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 transition hover:text-[#00adee]"
                    >
                      <span className="text-[#00adee]">▸</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Widget */}
            <div>
              <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                CONTACT
              </h3>
              <div className="mt-6 divide-y divide-[#302e2c] text-[15px] text-[#9a9693]">
                <div className="flex items-start gap-3 pb-4">
                  <span className="text-base text-[#00adee]">📍</span>
                  <span>
                    63, Shanmuga Nagar, Sri Nagar Extn, Coimbatore - 641001.
                  </span>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <span className="text-base text-[#00adee]">✉</span>
                  <a
                    href="mailto:indraspolymer@yahoo.com"
                    className="transition hover:text-[#00adee]"
                  >
                    indraspolymer@yahoo.com
                  </a>
                </div>
                <div className="flex items-start gap-3 pt-4">
                  <span className="text-base text-[#00adee]">☎</span>
                  <span>+91 90036 52225 , +91 99443 59911</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#302e2c] bg-[#12100f] px-5 py-6 text-center text-[15px] text-[#9a9693]">
          © Copyright 2026 | All Rights reserved.
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[#00adee] bg-[#12100f]/90 text-lg font-bold text-[#00adee] shadow-lg transition hover:bg-[#00adee] hover:text-white"
      >
        ↑
      </button>
    </>
  );
}
