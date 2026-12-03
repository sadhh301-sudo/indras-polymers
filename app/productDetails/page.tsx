"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { polymerCategories } from "../data/polymers";

export default function ProductDetailsPage() {
  const [openCategoryIds, setOpenCategoryIds] = useState<string[]>([
    polymerCategories[0].id,
  ]);

  function toggleCategory(id: string) {
    setOpenCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="PRODUCT DETAILS" breadcrumb="PRODUCT DETAILS" />

        {/* Polymer Grade Accordion */}
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <FramedSubtitle>Technical Grades</FramedSubtitle>
                <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-4xl">
                  POLYMER GRADES &amp; DATASHEETS
                </h2>
              </div>
              <Link
                href="/quote"
                className="btn-sweep inline-block bg-[#00adee] px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-white transition"
              >
                REQUEST A QUOTE
              </Link>
            </div>

            <div className="divide-y divide-[#eee] border border-[#eee]">
              {polymerCategories.map((category) => {
                const isOpen = openCategoryIds.includes(category.id);
                return (
                  <div key={category.id} className="bg-white">
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-bold text-[#181614] transition hover:bg-[#fafafa] sm:px-8"
                      aria-expanded={isOpen}
                    >
                      <span>{category.title}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#00adee] text-xl font-bold text-white">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#eee] px-6 pb-8 pt-6 sm:px-8">
                        <p className="text-base leading-8 text-[#797672]">
                          {category.description}
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {category.grades.map((grade) => (
                            <div
                              key={grade.code}
                              className="flex items-center gap-3 border border-gray-100 bg-[#fafafa] px-4 py-3"
                            >
                              <span className="font-bold text-[#00adee]">✓</span>
                              {grade.datasheetUrl ? (
                                <a
                                  href={grade.datasheetUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#181614] transition hover:text-[#00adee]"
                                >
                                  {grade.displayName}
                                </a>
                              ) : (
                                <span className="font-semibold text-[#181614]">
                                  {grade.displayName}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Applications of Polymers */}
        <section className="bg-[#f7f7f7] py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <FramedSubtitle>Applications</FramedSubtitle>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-4xl">
              APPLICATIONS OF POLYMERS
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {polymerCategories.map((category) => (
                <div
                  key={category.id}
                  className="border border-gray-200 bg-white p-6 sm:p-8"
                >
                  <h3 className="border-b-2 border-[#00adee] pb-3 text-lg font-black uppercase tracking-wide text-[#181614]">
                    {category.shortTitle}
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-[#797672]">
                    {category.grades.map((grade) => (
                      <li key={grade.code} className="flex items-start gap-3">
                        <span className="mt-0.5 font-bold text-[#00adee]">
                          ▸
                        </span>
                        <span>
                          <strong className="text-[#181614]">
                            {grade.code}
                          </strong>{" "}
                          - {grade.application}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
