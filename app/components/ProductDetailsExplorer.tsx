"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FramedSubtitle } from "./FramedSubtitle";
import { useQuote } from "./QuoteContext";
import { catalogProducts, polymerCategories } from "../data/polymers";
import {
  ArrowRightIcon,
  CheckIcon,
  FileTextIcon,
  SearchIcon,
} from "./Icons";

export function ProductDetailsExplorer() {
  const [openCategoryIds, setOpenCategoryIds] = useState<string[]>(
    polymerCategories.map((c) => c.id)
  );
  const [query, setQuery] = useState("");
  const { isSelected, toggleItem } = useQuote();

  function toggleCategory(id: string) {
    setOpenCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return polymerCategories;
    return polymerCategories
      .map((cat) => ({
        ...cat,
        grades: cat.grades.filter(
          (g) =>
            g.code.toLowerCase().includes(q) ||
            g.displayName.toLowerCase().includes(q) ||
            g.application.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.grades.length > 0);
  }, [query]);

  return (
    <>
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <FramedSubtitle>Technical Grades</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
                POLYMER GRADES &amp; DATASHEETS
              </h2>
              <p className="mt-2.5 max-w-2xl text-base text-[#5f5b57]">
                Search across all 34 polymer grades, download official technical
                datasheets, or add grades directly to your quote request.
              </p>
            </div>
            <Link
              href="/quote"
              className="btn-sweep inline-flex shrink-0 items-center justify-center gap-2 bg-[#00adee] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
            >
              <span>Request a Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-lg">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5f5b57]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search grade code (e.g. H100EY, MI3530) or application..."
                className="w-full border border-gray-300 bg-[#f4f7f9] py-3 pl-10 pr-4 text-sm text-[#12100f] outline-none focus:border-[#00adee] focus:bg-white"
              />
            </div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() =>
                  setOpenCategoryIds(polymerCategories.map((c) => c.id))
                }
                className="text-[#008fc7] hover:underline"
              >
                Expand All
              </button>
              <span className="text-gray-300">|</span>
              <button
                type="button"
                onClick={() => setOpenCategoryIds([])}
                className="text-[#5f5b57] hover:text-[#12100f]"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {filteredCategories.map((category) => {
              const isOpen = openCategoryIds.includes(category.id);
              return (
                <div
                  key={category.id}
                  className="border border-gray-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className="flex w-full items-center justify-between gap-4 bg-[#f4f7f9] px-5 py-4 text-left transition hover:bg-[#ebeff3] sm:px-7"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="bg-[#12100f] px-2.5 py-1 font-mono text-xs font-bold text-[#00adee]">
                        {category.gradeFamily}
                      </span>
                      <span className="text-base font-bold text-[#12100f] sm:text-lg">
                        {category.title}
                      </span>
                      <span className="font-mono text-xs text-[#5f5b57]">
                        ({category.grades.length} grades)
                      </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#00adee] font-mono text-lg font-bold text-white">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-gray-200 p-5 sm:p-7">
                      <p className="text-sm leading-7 text-[#5f5b57] sm:text-base">
                        {category.description}
                      </p>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {category.grades.map((grade) => {
                          const catalogItem = catalogProducts.find(
                            (p) => p.id === grade.code
                          );
                          const selected = isSelected(grade.code);
                          return (
                            <div
                              key={grade.code}
                              className={`flex flex-col justify-between border p-4 transition ${
                                selected
                                  ? "border-[#00adee] bg-[#00adee]/5"
                                  : "border-gray-200 bg-[#f4f7f9]"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <Link
                                    href={
                                      catalogItem
                                        ? `/products/${catalogItem.slug}`
                                        : "/products"
                                    }
                                    className="font-mono text-sm font-bold text-[#12100f] hover:text-[#00adee]"
                                  >
                                    {grade.displayName}
                                  </Link>
                                  {grade.datasheetUrl && (
                                    <a
                                      href={grade.datasheetUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#008fc7] hover:underline"
                                    >
                                      <FileTextIcon className="h-3.5 w-3.5" />
                                      <span>PDF</span>
                                    </a>
                                  )}
                                </div>
                                <p className="mt-2 text-xs leading-5 text-[#5f5b57]">
                                  {grade.application}
                                </p>
                              </div>

                              <div className="mt-4 flex items-center justify-between border-t border-gray-200/80 pt-3">
                                <Link
                                  href={
                                    catalogItem
                                      ? `/products/${catalogItem.slug}`
                                      : "/products"
                                  }
                                  className="text-[11px] font-bold uppercase tracking-wider text-[#12100f] hover:text-[#00adee]"
                                >
                                  View Specs →
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => toggleItem(grade.code)}
                                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                                    selected
                                      ? "bg-[#12100f] text-[#00adee]"
                                      : "bg-[#00adee] text-white hover:bg-[#12100f]"
                                  }`}
                                >
                                  {selected && (
                                    <CheckIcon className="h-3 w-3" />
                                  )}
                                  <span>{selected ? "Added" : "Quote"}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredCategories.length === 0 && (
              <div className="border border-gray-200 bg-[#f4f7f9] p-10 text-center">
                <p className="font-bold text-[#12100f]">
                  No polymer grades match &ldquo;{query}&rdquo;.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Applications of Polymers Matrix */}
      <section className="bg-[#f4f7f9] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <FramedSubtitle>Applications</FramedSubtitle>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
            APPLICATIONS OF POLYMERS
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {polymerCategories.map((category) => (
              <div
                key={category.id}
                className="border border-gray-200 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b-2 border-[#00adee] pb-3">
                  <h3 className="text-lg font-black uppercase tracking-wide text-[#12100f]">
                    {category.shortTitle}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#008fc7]">
                    {category.gradeFamily}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm leading-6 text-[#5f5b57]">
                  {category.grades.map((grade) => (
                    <li key={grade.code} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00adee]" />
                      <span>
                        <strong className="font-mono text-[#12100f]">
                          {grade.code}
                        </strong>{" "}
                        — {grade.application}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
