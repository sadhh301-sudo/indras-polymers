import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBanner } from "../components/PageBanner";
import { QuoteForm } from "../components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request pricing and availability from Indras Polymers for PP, PPCP, HDPE, LDPE, LLDPE grades, Masterbatches, and Polymer Compounds.",
};

export default function QuotePage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="GET A QUOTE"
        breadcrumb="Get a Quote"
        subtitle="Select your required polymer grades and send us your industrial quantity and delivery specifications."
      />

      <section className="bg-[#f4f7f9] py-16 md:py-24">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-5 py-10 text-center font-mono text-sm font-semibold text-[#5f5b57]">
              Loading quote form...
            </div>
          }
        >
          <QuoteForm />
        </Suspense>
      </section>
    </div>
  );
}
