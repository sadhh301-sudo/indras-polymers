"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuote } from "./QuoteContext";
import { catalogProducts, polymerCategories } from "../data/polymers";
import { ArrowRightIcon, CheckIcon, FileTextIcon } from "./Icons";

type FamilyTab = "PP" | "PPCP" | "HDPE" | "LDPE" | "LLDPE" | "SPECIALTY";

const tabs: { id: FamilyTab; label: string }[] = [
  { id: "PP", label: "PP Homopolymer" },
  { id: "PPCP", label: "PP Copolymer" },
  { id: "HDPE", label: "HDPE" },
  { id: "LDPE", label: "LDPE" },
  { id: "LLDPE", label: "LLDPE" },
  { id: "SPECIALTY", label: "Masterbatch & Compounds" },
];

export function InteractivePolymerFinder() {
  const [activeTab, setActiveTab] = useState<FamilyTab>("PP");
  const { isSelected, toggleItem } = useQuote();

  const matchingCategories = polymerCategories.filter(
    (c) => c.gradeFamily === activeTab
  );

  const activeProducts =
    activeTab === "SPECIALTY"
      ? catalogProducts.filter((p) => p.category !== "Resin")
      : catalogProducts.filter((p) => p.grade === activeTab);

  const visibleProducts = activeProducts.slice(0, 6);

  return (
    <section className="bg-[#f4f7f9] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00adee]/30 bg-[#00adee]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#008fc7]">
              <span className="h-2 w-2 rounded-full bg-[#00adee]" />
              Interactive Grade Explorer
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#12100f] sm:text-4xl">
              Explore Polymer Families &amp; Grades
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-[#5f5b57]">
              Switch between resin families to compare industrial applications,
              inspect datasheets, and build your quote list.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#12100f] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#00adee]"
          >
            <span>Open Full 36-Item Catalog</span>
            <ArrowRightIcon className="h-4 w-4 text-[#00adee]" />
          </Link>
        </div>

        {/* Pill Tabs */}
        <div
          role="tablist"
          aria-label="Polymer families"
          className="mt-8 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  active
                    ? "bg-[#12100f] text-[#00adee] shadow-md ring-2 ring-[#00adee]"
                    : "border border-gray-200 bg-white text-[#12100f] hover:border-[#00adee] hover:text-[#008fc7]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Family Context Banner */}
        {matchingCategories.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {matchingCategories.map((cat) => (
              <div
                key={cat.id}
                className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-xs ${
                  matchingCategories.length === 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#12100f]">
                    {cat.title}
                  </h3>
                  <span className="rounded-full bg-[#00adee]/10 px-3 py-1 font-mono text-xs font-bold text-[#008fc7]">
                    {cat.grades.length} Grades
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#5f5b57]">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#12100f]">
              Masterbatches &amp; Customized Polymer Compounds
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#5f5b57]">
              Colour concentrates, functional additive masterbatches, and
              tailored polymer compounds engineered to match commercial and
              industrial manufacturing lines.
            </p>
          </div>
        )}

        {/* Grade Cards */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const selected = isSelected(product.id);
            return (
              <div
                key={product.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#00adee] hover:shadow-lg ${
                  selected
                    ? "border-[#00adee] ring-2 ring-[#00adee]/40"
                    : "border-gray-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#12100f] px-3 py-1 font-mono text-xs font-bold text-[#00adee]">
                      {product.gradeCode || product.category}
                    </span>
                    {product.datasheetUrl && (
                      <a
                        href={product.datasheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#008fc7] hover:underline"
                      >
                        <FileTextIcon className="h-3.5 w-3.5" />
                        <span>Datasheet</span>
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-4 block text-lg font-bold text-[#12100f] transition hover:text-[#00adee]"
                  >
                    {product.quoteLabel}
                  </Link>

                  <p className="mt-2 text-sm leading-6 text-[#5f5b57]">
                    {product.applicationSummary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-[#12100f] transition hover:text-[#00adee]"
                  >
                    View Specs →
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleItem(product.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                      selected
                        ? "bg-[#12100f] text-[#00adee]"
                        : "bg-[#00adee] text-white hover:bg-[#12100f]"
                    }`}
                  >
                    {selected && <CheckIcon className="h-3.5 w-3.5" />}
                    <span>{selected ? "Added" : "Add to Quote"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {activeProducts.length > 6 && (
          <div className="mt-8 text-center">
            <Link
              href={`/products?grade=${encodeURIComponent(activeTab)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#00adee] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#008fc7] transition hover:bg-[#00adee] hover:text-white"
            >
              <span>
                View All {activeProducts.length} {activeTab} Grades
              </span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
