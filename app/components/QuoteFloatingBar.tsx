"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuote } from "./QuoteContext";
import { ArrowRightIcon, XIcon } from "./Icons";

export function QuoteFloatingBar() {
  const pathname = usePathname();
  const { selectedProducts, removeItem, clearItems } = useQuote();

  if (selectedProducts.length === 0 || pathname === "/quote") {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-2xl border border-[#00adee]/40 bg-[#12100f]/95 p-3.5 text-white shadow-2xl backdrop-blur-md sm:bottom-6 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#00adee] px-1.5 font-mono text-xs font-bold text-[#12100f]">
              {selectedProducts.length}
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Grades Selected for Quote
            </p>
            <button
              type="button"
              onClick={clearItems}
              className="ml-2 text-[11px] font-medium text-white/60 underline underline-offset-2 transition hover:text-white"
            >
              Clear
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {selectedProducts.slice(0, 5).map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white/90"
              >
                {item.quoteLabel}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.quoteLabel}`}
                  className="text-white/60 transition hover:text-[#00adee]"
                >
                  <XIcon className="h-3 w-3" />
                </button>
              </span>
            ))}
            {selectedProducts.length > 5 && (
              <span className="px-1.5 py-0.5 font-mono text-[11px] text-[#00adee]">
                +{selectedProducts.length - 5} more
              </span>
            )}
          </div>
        </div>

        <Link
          href="/quote"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#00adee] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#12100f]"
        >
          Proceed to Quote
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
