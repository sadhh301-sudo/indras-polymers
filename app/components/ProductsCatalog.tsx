"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import { FramedSubtitle } from "./FramedSubtitle";
import { useQuote } from "./QuoteContext";
import {
  capabilityShowcase,
  catalogProducts,
  type CatalogProduct,
} from "../data/polymers";
import {
  ArrowRightIcon,
  CheckIcon,
  FileTextIcon,
  SearchIcon,
  SlidersIcon,
  XIcon,
} from "./Icons";

const CATEGORY_OPTIONS: CatalogProduct["category"][] = [
  "Masterbatch",
  "Resin",
  "Compound",
];
const TYPE_OPTIONS: CatalogProduct["type"][] = [
  "Colour",
  "Raw Material",
  "Custom",
];
const GRADE_OPTIONS = ["PP", "PPCP", "HDPE", "LDPE", "LLDPE"] as const;

function FilterGroup({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-200 bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-bold uppercase tracking-[0.14em] text-[#12100f] transition hover:bg-[#f4f7f9]"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="flex h-6 w-6 items-center justify-center bg-[#12100f] font-mono text-sm font-bold text-[#00adee]">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="space-y-2.5 border-t border-gray-100 px-4 py-4">
          {children}
        </div>
      )}
    </div>
  );
}

function parseListParam(
  param: string | null,
  allowed: readonly string[]
): string[] {
  if (!param) return [];
  return param
    .split(",")
    .map((s) => s.trim())
    .filter((s) => allowed.includes(s));
}

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  return (
    <ProductsCatalogInner
      key={searchParams.toString()}
      searchParams={searchParams}
    />
  );
}

function ProductsCatalogInner({
  searchParams,
}: {
  searchParams: ReadonlyURLSearchParams;
}) {
  const { isSelected, toggleItem, selectedProducts, clearItems } = useQuote();

  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get("q") ?? ""
  );
  const [categories, setCategories] = useState<string[]>(() =>
    parseListParam(searchParams.get("category"), CATEGORY_OPTIONS)
  );
  const [types, setTypes] = useState<string[]>([]);
  const [grades, setGrades] = useState<string[]>(() =>
    parseListParam(searchParams.get("grade"), GRADE_OPTIONS)
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [categoryOpen, setCategoryOpen] = useState(true);
  const [typeOpen, setTypeOpen] = useState(true);
  const [gradeOpen, setGradeOpen] = useState(true);

  function toggleFilter(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  function clearFilters() {
    setSearchQuery("");
    setCategories([]);
    setTypes([]);
    setGrades([]);
  }

  const activeFilterCount =
    categories.length +
    types.length +
    grades.length +
    (searchQuery.trim() ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      const categoryMatch =
        categories.length === 0 || categories.includes(product.category);
      const typeMatch = types.length === 0 || types.includes(product.type);
      const gradeMatch =
        grades.length === 0 ||
        (product.grade !== undefined && grades.includes(product.grade));
      const searchMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.quoteLabel.toLowerCase().includes(q) ||
        (product.gradeCode && product.gradeCode.toLowerCase().includes(q)) ||
        (product.grade && product.grade.toLowerCase().includes(q)) ||
        product.description.toLowerCase().includes(q) ||
        product.applicationSummary.toLowerCase().includes(q);

      return categoryMatch && typeMatch && gradeMatch && searchMatch;
    });
  }, [categories, types, grades, searchQuery]);

  const filterSidebarContent = (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <h3 className="text-sm font-black uppercase tracking-wider text-[#12100f]">
          Filter Catalog
        </h3>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-bold uppercase tracking-wider text-[#008fc7] hover:underline"
          >
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      <FilterGroup
        title="Category"
        open={categoryOpen}
        onToggle={() => setCategoryOpen((prev) => !prev)}
      >
        {CATEGORY_OPTIONS.map((item) => {
          const count = catalogProducts.filter(
            (p) => p.category === item
          ).length;
          return (
            <label
              key={item}
              className="flex cursor-pointer items-center justify-between text-sm font-medium text-[#12100f]"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={categories.includes(item)}
                  onChange={() => toggleFilter(item, categories, setCategories)}
                  className="h-4 w-4 accent-[#00adee]"
                />
                <span>{item}</span>
              </span>
              <span className="font-mono text-xs text-[#5f5b57]">
                {count}
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <FilterGroup
        title="Product Type"
        open={typeOpen}
        onToggle={() => setTypeOpen((prev) => !prev)}
      >
        {TYPE_OPTIONS.map((item) => {
          const count = catalogProducts.filter((p) => p.type === item).length;
          return (
            <label
              key={item}
              className="flex cursor-pointer items-center justify-between text-sm font-medium text-[#12100f]"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={types.includes(item)}
                  onChange={() => toggleFilter(item, types, setTypes)}
                  className="h-4 w-4 accent-[#00adee]"
                />
                <span>{item}</span>
              </span>
              <span className="font-mono text-xs text-[#5f5b57]">
                {count}
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <FilterGroup
        title="Polymer Grade"
        open={gradeOpen}
        onToggle={() => setGradeOpen((prev) => !prev)}
      >
        {GRADE_OPTIONS.map((item) => {
          const count = catalogProducts.filter((p) => p.grade === item).length;
          return (
            <label
              key={item}
              className="flex cursor-pointer items-center justify-between text-sm font-medium text-[#12100f]"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={grades.includes(item)}
                  onChange={() => toggleFilter(item, grades, setGrades)}
                  className="h-4 w-4 accent-[#00adee]"
                />
                <span>{item}</span>
              </span>
              <span className="font-mono text-xs text-[#5f5b57]">
                {count}
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <button
        type="button"
        onClick={clearFilters}
        className="btn-sweep w-full bg-[#12100f] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <>
      <section className="bg-[#f4f7f9] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          {/* Header & Search Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 lg:flex-row lg:items-end">
            <div>
              <FramedSubtitle>Polymer Catalog</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
                EXPLORE OUR POLYMER GRADES
              </h2>
              <p className="mt-2.5 max-w-2xl text-base leading-7 text-[#5f5b57]">
                Filter across Polypropylene (PP, PPCP), Polyethylene (HDPE,
                LDPE, LLDPE), Masterbatches, and Polymer Compounds, inspect
                datasheets, or add grades to your quote request.
              </p>
            </div>
            <Link
              href="/product-details"
              className="btn-sweep inline-flex shrink-0 items-center justify-center gap-2 bg-[#00adee] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
            >
              <FileTextIcon className="h-4 w-4" />
              <span>All Grades &amp; Datasheets</span>
            </Link>
          </div>

          {/* Search & Mobile Filter Toggle Bar */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-xl">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5f5b57]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by grade code (e.g. H100EY, B56003) or application (e.g. syringes, crates)..."
                className="w-full border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm text-[#12100f] outline-none transition focus:border-[#00adee]"
              />
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 border border-gray-300 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#12100f] md:hidden"
              >
                <SlidersIcon className="h-4 w-4 text-[#00adee]" />
                <span>
                  Filters
                  {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </span>
              </button>

              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5f5b57]">
                {filteredProducts.length} of {catalogProducts.length} Items
              </p>
            </div>
          </div>

          {/* Mobile Collapsible Filters */}
          {mobileFiltersOpen && (
            <div className="mt-4 border border-[#00adee]/40 bg-white p-5 md:hidden">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-[#008fc7]">
                  Filter Options
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#12100f]"
                >
                  <XIcon className="h-4 w-4" />
                  <span>Done</span>
                </button>
              </div>
              {filterSidebarContent}
            </div>
          )}

          {/* Active Filter Pills */}
          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {categories.map((item) => (
                <button
                  key={`cat-${item}`}
                  type="button"
                  onClick={() => toggleFilter(item, categories, setCategories)}
                  className="inline-flex items-center gap-1.5 border border-[#00adee]/40 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#12100f] hover:border-[#00adee]"
                >
                  <span>Category: {item}</span>
                  <XIcon className="h-3.5 w-3.5 text-[#00adee]" />
                </button>
              ))}
              {types.map((item) => (
                <button
                  key={`type-${item}`}
                  type="button"
                  onClick={() => toggleFilter(item, types, setTypes)}
                  className="inline-flex items-center gap-1.5 border border-[#00adee]/40 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#12100f] hover:border-[#00adee]"
                >
                  <span>Type: {item}</span>
                  <XIcon className="h-3.5 w-3.5 text-[#00adee]" />
                </button>
              ))}
              {grades.map((item) => (
                <button
                  key={`grade-${item}`}
                  type="button"
                  onClick={() => toggleFilter(item, grades, setGrades)}
                  className="inline-flex items-center gap-1.5 border border-[#00adee]/40 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#12100f] hover:border-[#00adee]"
                >
                  <span>Grade: {item}</span>
                  <XIcon className="h-3.5 w-3.5 text-[#00adee]" />
                </button>
              ))}
            </div>
          )}

          {/* Main Grid */}
          <div className="mt-8 grid items-start gap-8 md:grid-cols-4">
            {/* Desktop Sticky Sidebar */}
            <aside className="hidden md:sticky md:top-28 md:block">
              {filterSidebarContent}
            </aside>

            {/* Product Cards */}
            <div className="md:col-span-3">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const selected = isSelected(product.id);
                  return (
                    <article
                      key={product.id}
                      className={`group flex flex-col border bg-white transition hover:-translate-y-0.5 hover:shadow-lg ${
                        selected
                          ? "border-[#00adee] ring-1 ring-[#00adee]"
                          : "border-gray-200 hover:border-[#00adee]"
                      }`}
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative block h-48 w-full overflow-hidden bg-[#f4f7f9]"
                      >
                        <Image
                          src={product.image}
                          alt={
                            product.gradeCode
                              ? `${product.name} ${product.gradeCode}`
                              : product.name
                          }
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                        <div className="absolute left-3 top-3 flex items-center gap-1.5">
                          <span className="bg-[#12100f]/90 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00adee]">
                            {product.grade || product.category}
                          </span>
                        </div>
                      </Link>

                      <div className="flex flex-1 flex-col p-5">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#008fc7]">
                          {product.type}
                        </span>
                        <Link
                          href={`/products/${product.slug}`}
                          className="mt-1 block"
                        >
                          <h3 className="text-lg font-bold text-[#12100f] transition group-hover:text-[#00adee]">
                            {product.gradeCode
                              ? `${product.grade} ${product.gradeCode}`
                              : product.name}
                          </h3>
                        </Link>

                        {product.grade && product.gradeCode && (
                          <div className="mt-3 grid grid-cols-2 gap-2 border border-gray-200 bg-[#f4f7f9] p-2.5">
                            <div>
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5f5b57]">
                                Family
                              </p>
                              <p className="mt-0.5 font-mono text-xs font-bold text-[#12100f]">
                                {product.grade}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5f5b57]">
                                Grade Code
                              </p>
                              <p className="mt-0.5 font-mono text-xs font-bold text-[#008fc7]">
                                {product.gradeCode}
                              </p>
                            </div>
                          </div>
                        )}

                        <p className="mt-3 flex-1 text-sm leading-6 text-[#5f5b57]">
                          {product.applicationSummary}
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/products/${product.slug}`}
                              className="text-xs font-bold uppercase tracking-wider text-[#12100f] transition hover:text-[#00adee]"
                            >
                              Specs →
                            </Link>
                            {product.datasheetUrl && (
                              <a
                                href={product.datasheetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold uppercase tracking-wider text-[#008fc7] underline underline-offset-4 hover:text-[#12100f]"
                              >
                                PDF
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleItem(product.id)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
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
                    </article>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <div className="col-span-full border border-gray-200 bg-white p-12 text-center">
                    <p className="text-base font-bold text-[#12100f]">
                      No matching polymer grades found.
                    </p>
                    <p className="mt-1 text-sm text-[#5f5b57]">
                      Try clearing your search query or adjusting the active
                      filters.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-5 bg-[#00adee] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#12100f]"
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}
              </div>

              {/* Selected Summary Panel */}
              {selectedProducts.length > 0 && (
                <div className="mt-8 border-2 border-[#00adee] bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black uppercase text-[#12100f]">
                      Selected Grades for Quote ({selectedProducts.length})
                    </h3>
                    <button
                      type="button"
                      onClick={clearItems}
                      className="text-xs font-bold uppercase tracking-wider text-red-600 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProducts.map((product) => (
                      <span
                        key={product.id}
                        className="inline-flex items-center gap-2 border border-gray-200 bg-[#f4f7f9] px-3 py-1.5 font-mono text-xs font-semibold text-[#12100f]"
                      >
                        <span>{product.quoteLabel}</span>
                        <button
                          type="button"
                          onClick={() => toggleItem(product.id)}
                          aria-label={`Remove ${product.quoteLabel}`}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XIcon className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/quote"
                    className="btn-sweep mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#00adee] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
                  >
                    <span>Continue to Quote Request</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Polymer Capabilities & Applications Showcase */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <FramedSubtitle>Supply Capabilities</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
                COMPLETE POLYMER PRODUCT RANGE
              </h2>
            </div>
            <Link
              href="/product-details"
              className="text-xs font-bold uppercase tracking-wider text-[#008fc7] hover:underline"
            >
              View Technical Datasheets →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityShowcase.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden border border-gray-200 bg-[#12100f] text-white transition hover:-translate-y-0.5 hover:border-[#00adee] hover:shadow-xl"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12100f] via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 bg-[#12100f]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00adee]">
                    {item.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold uppercase text-white transition group-hover:text-[#00adee]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-white/70">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00adee]">
                    <span>Explore</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
