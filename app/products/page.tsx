"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import {
  catalogProducts,
  showcaseImages,
  type CatalogProduct,
} from "../data/polymers";

function FilterBox({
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
    <div className="border border-gray-200 bg-white p-5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between border-b border-gray-200 pb-3 text-left text-base font-bold uppercase tracking-wide text-[#181614]"
      >
        {title}
        <span className="flex h-7 w-7 items-center justify-center bg-[#00adee] text-lg font-bold text-white">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && <div className="space-y-3 pt-4">{children}</div>}
    </div>
  );
}

export default function ProductsPage() {
  const [categories, setCategories] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [grades, setGrades] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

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

  function toggleProduct(product: CatalogProduct) {
    setSelectedProducts((prev) =>
      prev.includes(product.id)
        ? prev.filter((item) => item !== product.id)
        : [...prev, product.id]
    );
  }

  function clearFilters() {
    setCategories([]);
    setTypes([]);
    setGrades([]);
  }

  const filteredProducts = catalogProducts.filter((product) => {
    const categoryMatch =
      categories.length === 0 || categories.includes(product.category);
    const typeMatch = types.length === 0 || types.includes(product.type);
    const gradeMatch =
      grades.length === 0 ||
      (product.grade !== undefined && grades.includes(product.grade));

    return categoryMatch && typeMatch && gradeMatch;
  });

  const selectedProductDetails = catalogProducts.filter((product) =>
    selectedProducts.includes(product.id)
  );

  const quoteSelectionParam = selectedProductDetails
    .map((product) =>
      product.gradeCode ? `${product.grade} ${product.gradeCode}` : product.name
    )
    .join(",");

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="OUR PRODUCTS" breadcrumb="OUR PRODUCTS" />

        {/* Catalog Intro + Filters + Cards */}
        <section className="bg-[#f7f7f7] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-10 md:flex-row md:items-end">
              <div>
                <FramedSubtitle>Polymer Catalog</FramedSubtitle>
                <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-4xl">
                  EXPLORE OUR POLYMER GRADES
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-[#797672]">
                  Filter across Polypropylene (PP, PPCP), Polyethylene (HDPE,
                  LDPE, LLDPE), Masterbatches, and Polymer Compounds, or add
                  grades directly to your quote request.
                </p>
              </div>
              <Link
                href="/productDetails"
                className="btn-sweep shrink-0 bg-[#00adee] px-7 py-4 text-center text-sm font-bold uppercase tracking-wider text-white transition"
              >
                Product Details &amp; Datasheets
              </Link>
            </div>

            <div className="mt-10 grid items-start gap-8 md:grid-cols-4">
              {/* Sidebar Filters */}
              <aside className="space-y-5 md:sticky md:top-28">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black uppercase tracking-wide text-[#181614]">
                    Filters
                  </h3>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm font-bold text-[#00adee] hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <FilterBox
                  title="Category"
                  open={categoryOpen}
                  onToggle={() => setCategoryOpen((prev) => !prev)}
                >
                  {["Masterbatch", "Resin", "Compound"].map((item) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#181614]"
                    >
                      <input
                        type="checkbox"
                        checked={categories.includes(item)}
                        onChange={() =>
                          toggleFilter(item, categories, setCategories)
                        }
                        className="h-4 w-4 accent-[#00adee]"
                      />
                      {item}
                    </label>
                  ))}
                </FilterBox>

                <FilterBox
                  title="Product Type"
                  open={typeOpen}
                  onToggle={() => setTypeOpen((prev) => !prev)}
                >
                  {["Colour", "Raw Material", "Custom"].map((item) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#181614]"
                    >
                      <input
                        type="checkbox"
                        checked={types.includes(item)}
                        onChange={() => toggleFilter(item, types, setTypes)}
                        className="h-4 w-4 accent-[#00adee]"
                      />
                      {item}
                    </label>
                  ))}
                </FilterBox>

                <FilterBox
                  title="Grade"
                  open={gradeOpen}
                  onToggle={() => setGradeOpen((prev) => !prev)}
                >
                  {["PP", "PPCP", "HDPE", "LDPE", "LLDPE"].map((item) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#181614]"
                    >
                      <input
                        type="checkbox"
                        checked={grades.includes(item)}
                        onChange={() => toggleFilter(item, grades, setGrades)}
                        className="h-4 w-4 accent-[#00adee]"
                      />
                      {item}
                    </label>
                  ))}
                </FilterBox>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-sweep w-full bg-[#12100f] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition"
                >
                  Reset Filters
                </button>
              </aside>

              {/* Product Grid */}
              <div className="md:col-span-3">
                <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#797672]">
                  {filteredProducts.length} Products Found
                </p>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => {
                    const isSelected = selectedProducts.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        className="flex flex-col border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-[#00adee] hover:shadow-md"
                      >
                        <img
                          src={product.image}
                          alt={
                            product.gradeCode
                              ? `${product.name} ${product.gradeCode}`
                              : product.name
                          }
                          className="h-48 w-full object-cover"
                        />

                        <div className="flex flex-1 flex-col p-5">
                          <span className="text-xs font-bold uppercase tracking-widest text-[#00adee]">
                            {product.type}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-[#181614]">
                            {product.name}
                          </h3>

                          {product.grade && product.gradeCode && (
                            <div className="mt-3 grid grid-cols-2 gap-2 border border-gray-200 bg-[#f7f7f7] p-3">
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#797672]">
                                  Grade
                                </p>
                                <p className="mt-0.5 font-bold text-[#181614]">
                                  {product.grade}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#797672]">
                                  Code
                                </p>
                                <p className="mt-0.5 font-bold text-[#00adee]">
                                  {product.gradeCode}
                                </p>
                              </div>
                            </div>
                          )}

                          <p className="mt-3 flex-1 text-sm leading-6 text-[#797672]">
                            {product.description}
                          </p>

                          <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                            {product.datasheetUrl ? (
                              <a
                                href={product.datasheetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold uppercase tracking-wider text-[#181614] underline decoration-[#00adee] underline-offset-4 transition hover:text-[#00adee]"
                              >
                                Datasheet PDF
                              </a>
                            ) : (
                              <Link
                                href="/productDetails"
                                className="text-xs font-bold uppercase tracking-wider text-[#797672] transition hover:text-[#00adee]"
                              >
                                Specifications
                              </Link>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleProduct(product)}
                              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition ${
                                isSelected
                                  ? "bg-[#12100f] ring-2 ring-[#00adee]"
                                  : "bg-[#00adee] hover:bg-[#2b2c2e]"
                              }`}
                            >
                              {isSelected ? "Added ✓" : "Add to Quote"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {filteredProducts.length === 0 && (
                    <p className="col-span-full border border-gray-200 bg-white p-10 text-center font-medium text-[#797672]">
                      No products found. Try changing your filters.
                    </p>
                  )}
                </div>

                {/* Selected Products Bar */}
                {selectedProducts.length > 0 && (
                  <div className="mt-8 border-[3px] border-[#00adee] bg-white p-6">
                    <h3 className="text-lg font-black uppercase text-[#181614]">
                      Selected Grades for Quote ({selectedProducts.length})
                    </h3>

                    <ul className="mt-4 space-y-2 text-sm font-medium text-[#181614]">
                      {selectedProductDetails.map((product) => (
                        <li
                          key={product.id}
                          className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2"
                        >
                          <span>
                            {product.name}
                            {product.gradeCode && ` — ${product.gradeCode}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleProduct(product)}
                            className="text-xs font-bold uppercase text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/quote?selectedProducts=${encodeURIComponent(
                        quoteSelectionParam
                      )}`}
                      className="btn-sweep mt-5 block bg-[#00adee] px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white transition"
                    >
                      Continue to Quote Request
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Brand & Partner Visual Showcase (from indraspolymers.com/products) */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="text-center">
              <FramedSubtitle>Polymer Portfolio</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-4xl">
                COMPLETE POLYMER PRODUCT RANGE
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {showcaseImages.map((src, index) => (
                <Link
                  key={src}
                  href="/productDetails"
                  className="group overflow-hidden border border-gray-200 bg-white p-4 transition hover:border-[#00adee] hover:shadow-md"
                >
                  <img
                    src={src}
                    alt={`Indras Polymers product showcase ${index + 1}`}
                    className="h-56 w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
