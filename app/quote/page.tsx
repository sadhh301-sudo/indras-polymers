"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { polymerCategories } from "../data/polymers";

function QuoteFormContent() {
  const searchParams = useSearchParams();
  const initialSelection = searchParams.get("selectedProducts");

  const [selectedGrades, setSelectedGrades] = useState<string[]>(() =>
    initialSelection
      ? initialSelection
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : []
  );
  const [openCategoryIds, setOpenCategoryIds] = useState<string[]>([
    polymerCategories[0].id,
  ]);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  function toggleCategory(id: string) {
    setOpenCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleGrade(label: string) {
    setSelectedGrades((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const notes = String(formData.get("message") || "").trim();

    setStatus("Sending quote request...");
    setIsError(false);

    const productSummary =
      selectedGrades.length > 0 ? selectedGrades.join(", ") : "General Enquiry";
    const composedMessage =
      notes ||
      `Quote request submitted for polymer grades: ${productSummary}`;

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          product: productSummary,
          message: composedMessage,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send quote request.");
      }

      setStatus("Quote request sent successfully!");
      setSelectedGrades([]);
      form.reset();
    } catch (error) {
      setIsError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-5">
      <div className="text-center">
        <FramedSubtitle>Request Pricing</FramedSubtitle>
        <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-5xl">
          GET A QUOTE
        </h2>
        <p className="mt-3 text-base text-[#797672]">
          Select the polymer grades you require and share your contact details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-12 border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Full Name"
              className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Email Address"
              className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
            />
          </div>
        </div>

        {/* 6-Category Accordion with Grade Checkboxes */}
        <div className="mt-8 space-y-3">
          <p className="text-sm font-bold uppercase tracking-wide text-[#181614]">
            Select Polymer Grades ({selectedGrades.length} selected)
          </p>

          {polymerCategories.map((category) => {
            const isOpen = openCategoryIds.includes(category.id);
            return (
              <div key={category.id} className="border border-gray-200">
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between bg-[#f7f7f7] px-5 py-3.5 text-left text-sm font-bold uppercase tracking-wide text-[#00adee] transition hover:bg-[#efefef]"
                  aria-expanded={isOpen}
                >
                  <span>{category.title}</span>
                  <span className="text-lg font-black text-[#181614]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid gap-3 bg-white p-5 sm:grid-cols-2 md:grid-cols-3">
                    {category.grades.map((grade) => {
                      const checked = selectedGrades.includes(grade.displayName);
                      return (
                        <label
                          key={grade.code}
                          className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#181614]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleGrade(grade.displayName)}
                            className="h-4 w-4 accent-[#00adee]"
                          />
                          <span>{grade.displayName}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
            Additional Requirements (Optional)
          </label>
          <textarea
            name="message"
            rows={3}
            placeholder="Quantity, delivery location, or custom compound notes..."
            className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
          />
        </div>

        <div className="mt-8 text-center">
          <button
            type="submit"
            className="btn-sweep inline-block bg-[#00adee] px-14 py-5 text-[15px] font-bold uppercase tracking-wider text-white transition"
          >
            SEND MESSAGE
          </button>
        </div>

        {status && (
          <p
            className={`mt-4 text-center text-sm font-semibold ${
              isError ? "text-red-600" : "text-[#00adee]"
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </div>
  );
}

export default function QuotePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="GET A QUOTE" breadcrumb="GET A QUOTE" />

        <section className="bg-[#f7f7f7] py-16 md:py-24">
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl px-5 py-10 text-center text-sm font-semibold text-[#797672]">
                Loading quote form...
              </div>
            }
          >
            <QuoteFormContent />
          </Suspense>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
