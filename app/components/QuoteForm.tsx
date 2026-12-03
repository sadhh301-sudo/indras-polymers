"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FramedSubtitle } from "./FramedSubtitle";
import {
  normalizeSelectionToId,
  useQuote,
} from "./QuoteContext";
import { catalogProducts, polymerCategories } from "../data/polymers";
import { ArrowRightIcon, CheckIcon, XIcon } from "./Icons";

const specialtyItems = catalogProducts.filter((p) => p.category !== "Resin");

export function QuoteForm() {
  const searchParams = useSearchParams();
  const {
    selectedIds,
    selectedProducts,
    toggleItem,
    setItems,
    clearItems,
    isSelected,
  } = useQuote();

  const [openCategoryIds, setOpenCategoryIds] = useState<string[]>([
    polymerCategories[0].id,
    "specialty",
  ]);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Merge any legacy ?selectedProducts= query parameter into QuoteContext
  useEffect(() => {
    const initialSelection = searchParams.get("selectedProducts");
    if (!initialSelection) return;
    const normalized = initialSelection
      .split(",")
      .map((item) => normalizeSelectionToId(item))
      .filter((item): item is string => Boolean(item));
    if (normalized.length > 0) {
      setItems([...selectedIds, ...normalized]);
    }
    // Only run when searchParams changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function toggleCategory(id: string) {
    setOpenCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const notes = String(formData.get("message") || "").trim();

    setIsSubmitting(true);
    setStatus("Sending quote request...");
    setIsError(false);
    setIsSuccess(false);

    const productSummary =
      selectedProducts.length > 0
        ? selectedProducts.map((p) => p.quoteLabel).join(", ")
        : "General Enquiry";

    const composedMessage =
      notes ||
      `Quote request submitted for polymer grades: ${productSummary}`;

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: "Quote Request",
          name: formData.get("name"),
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          location: formData.get("location"),
          quantity: formData.get("quantity"),
          product: productSummary,
          message: composedMessage,
          website: formData.get("website"),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send quote request.");
      }

      setIsSuccess(true);
      setStatus(
        "Quote request sent successfully! Our sales team will respond with pricing and availability."
      );
      clearItems();
      form.reset();
    } catch (error) {
      setIsError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5">
      <div className="text-center">
        <FramedSubtitle>Request Pricing</FramedSubtitle>
        <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-5xl">
          GET A QUOTE
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#5f5b57]">
          Select the polymer grades, masterbatches, or compounds you require and
          share your delivery details for fast B2B pricing.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
      >
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {/* Selected Grades Summary */}
        <div className="mb-8 border border-[#00adee]/40 bg-[#f4f7f9] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#12100f]">
              Selected Items ({selectedProducts.length})
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/products"
                className="text-xs font-bold uppercase tracking-wider text-[#008fc7] hover:underline"
              >
                + Browse Catalog
              </Link>
              {selectedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={clearItems}
                  className="text-xs font-bold uppercase tracking-wider text-red-600 hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {selectedProducts.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProducts.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 border border-gray-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#12100f]"
                >
                  <span>{item.quoteLabel}</span>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-label={`Remove ${item.quoteLabel}`}
                    className="text-red-600 hover:text-red-800"
                  >
                    <XIcon className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-[#5f5b57]">
              No specific grades selected yet — choose from the categories below
              or submit a general requirement.
            </p>
          )}
        </div>

        {/* Contact & Business Details */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="quote-name"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Full Name *
            </label>
            <input
              id="quote-name"
              type="text"
              name="name"
              required
              placeholder="Your full name"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="quote-company"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Company Name
            </label>
            <input
              id="quote-company"
              type="text"
              name="company"
              placeholder="Manufacturing unit / firm"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="quote-email"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Email Address *
            </label>
            <input
              id="quote-email"
              type="email"
              name="email"
              required
              placeholder="you@company.com"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="quote-phone"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Phone Number
            </label>
            <input
              id="quote-phone"
              type="tel"
              name="phone"
              placeholder="+91 90000 00000"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="quote-location"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Delivery City / State
            </label>
            <input
              id="quote-location"
              type="text"
              name="location"
              placeholder="e.g. Coimbatore, Chennai, Hosur"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="quote-quantity"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
            >
              Estimated Quantity
            </label>
            <input
              id="quote-quantity"
              type="text"
              name="quantity"
              placeholder="e.g. 5 MT / 2000 kg"
              className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
            />
          </div>
        </div>

        {/* Category Accordions */}
        <div className="mt-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#12100f]">
            Select Polymer Grades &amp; Formulations
          </p>

          {polymerCategories.map((category) => {
            const isOpen = openCategoryIds.includes(category.id);
            const countInCat = category.grades.filter((g) =>
              isSelected(g.code)
            ).length;
            return (
              <div key={category.id} className="border border-gray-200">
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between bg-[#f4f7f9] px-5 py-3.5 text-left transition hover:bg-[#ebeff3]"
                  aria-expanded={isOpen}
                >
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#12100f] sm:text-sm">
                      {category.title}
                    </span>
                    {countInCat > 0 && (
                      <span className="bg-[#00adee] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {countInCat} selected
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-lg font-bold text-[#008fc7]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid gap-3 bg-white p-5 sm:grid-cols-2 md:grid-cols-3">
                    {category.grades.map((grade) => {
                      const checked = isSelected(grade.code);
                      return (
                        <label
                          key={grade.code}
                          className={`flex cursor-pointer items-center gap-3 border px-3 py-2.5 text-sm font-medium transition ${
                            checked
                              ? "border-[#00adee] bg-[#00adee]/5 text-[#12100f]"
                              : "border-gray-200 text-[#12100f] hover:border-gray-300"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(grade.code)}
                            className="h-4 w-4 accent-[#00adee]"
                          />
                          <span className="font-mono text-xs font-semibold">
                            {grade.displayName}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Masterbatches & Compounds */}
          <div className="border border-gray-200">
            <button
              type="button"
              onClick={() => toggleCategory("specialty")}
              className="flex w-full items-center justify-between bg-[#f4f7f9] px-5 py-3.5 text-left transition hover:bg-[#ebeff3]"
              aria-expanded={openCategoryIds.includes("specialty")}
            >
              <span className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wide text-[#12100f] sm:text-sm">
                  MASTERBATCHES &amp; POLYMER COMPOUNDS
                </span>
                {specialtyItems.filter((item) => isSelected(item.id)).length >
                  0 && (
                  <span className="bg-[#00adee] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {
                      specialtyItems.filter((item) => isSelected(item.id))
                        .length
                    }{" "}
                    selected
                  </span>
                )}
              </span>
              <span className="font-mono text-lg font-bold text-[#008fc7]">
                {openCategoryIds.includes("specialty") ? "−" : "+"}
              </span>
            </button>

            {openCategoryIds.includes("specialty") && (
              <div className="grid gap-3 bg-white p-5 sm:grid-cols-2">
                {specialtyItems.map((item) => {
                  const checked = isSelected(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-center gap-3 border px-3 py-2.5 text-sm font-medium transition ${
                        checked
                          ? "border-[#00adee] bg-[#00adee]/5 text-[#12100f]"
                          : "border-gray-200 text-[#12100f] hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(item.id)}
                        className="h-4 w-4 accent-[#00adee]"
                      />
                      <span className="text-xs font-bold uppercase">
                        {item.name}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="quote-notes"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
          >
            Additional Requirements (Optional)
          </label>
          <textarea
            id="quote-notes"
            name="message"
            rows={3}
            placeholder="Specify target application, packaging preference, delivery timeline, or custom compound specs..."
            className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
          />
        </div>

        <div className="mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-sweep inline-flex w-full items-center justify-center gap-2 bg-[#00adee] px-10 py-4 text-xs font-bold uppercase tracking-wider text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <span>
              {isSubmitting ? "Submitting Quote Request..." : "Submit Quote Request"}
            </span>
            {!isSubmitting && <ArrowRightIcon className="h-4 w-4" />}
          </button>
        </div>

        {status && (
          <div
            role="status"
            className={`mt-5 flex items-start gap-2.5 border p-4 text-sm font-semibold ${
              isError
                ? "border-red-300 bg-red-50 text-red-700"
                : isSuccess
                  ? "border-[#00adee]/40 bg-[#00adee]/10 text-[#12100f]"
                  : "border-gray-200 bg-[#f4f7f9] text-[#5f5b57]"
            }`}
          >
            {isSuccess && (
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00adee]" />
            )}
            <span>{status}</span>
          </div>
        )}
      </form>
    </div>
  );
}
