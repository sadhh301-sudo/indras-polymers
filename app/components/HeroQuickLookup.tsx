"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, SearchIcon } from "./Icons";

const quickFamilies = [
  { label: "PP Homopolymer", code: "PP", count: 13 },
  { label: "PP Copolymer", code: "PPCP", count: 6 },
  { label: "HDPE", code: "HDPE", count: 3 },
  { label: "LDPE", code: "LDPE", count: 5 },
  { label: "LLDPE", code: "LLDPE", count: 7 },
];

export function HeroQuickLookup() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-[#12100f]/80 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#00adee]">
          Quick Grade Finder
        </span>
        <span className="rounded-full border border-[#00adee]/40 bg-[#00adee]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00adee]">
          36 ITEMS IN STOCK
        </span>
      </div>

      <h2 className="mt-3 text-xl font-bold text-white">
        Find a Polymer Grade or Application
      </h2>
      <p className="mt-1 text-xs leading-5 text-white/65">
        Search by grade code (e.g. H100EY, B56003, MI3530) or application.
      </p>

      <form onSubmit={handleSearch} className="mt-4 flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Grade code or application..."
            className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-10 pr-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#00adee] focus:bg-white/10"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-[#00adee] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#12100f]"
        >
          Find
        </button>
      </form>

      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/55">
          Browse by Resin Family
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {quickFamilies.map((fam) => (
            <Link
              key={fam.code}
              href={`/products?grade=${fam.code}`}
              className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs transition hover:border-[#00adee] hover:bg-[#00adee]/10"
            >
              <span className="font-mono font-bold text-white group-hover:text-[#00adee]">
                {fam.code}
              </span>
              <span className="font-mono text-[10px] text-white/50">
                {fam.count}
              </span>
            </Link>
          ))}
          <Link
            href="/product-details"
            className="flex items-center justify-center gap-1 rounded-lg border border-[#00adee]/40 bg-[#00adee]/10 px-3 py-2 font-mono text-[11px] font-bold text-[#00adee] transition hover:bg-[#00adee] hover:text-[#12100f]"
          >
            <span>PDFs</span>
            <ArrowRightIcon className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
