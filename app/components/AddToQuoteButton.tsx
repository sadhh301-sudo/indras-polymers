"use client";

import { useQuote } from "./QuoteContext";
import { CheckIcon } from "./Icons";

export function AddToQuoteButton({
  productId,
  className = "",
}: {
  productId: string;
  className?: string;
}) {
  const { isSelected, toggleItem } = useQuote();
  const selected = isSelected(productId);

  return (
    <button
      type="button"
      onClick={() => toggleItem(productId)}
      className={`inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-wider transition ${
        selected
          ? "bg-[#12100f] text-[#00adee] ring-2 ring-[#00adee]"
          : "bg-[#00adee] text-white hover:bg-[#12100f]"
      } ${className}`}
    >
      {selected && <CheckIcon className="h-4 w-4" />}
      <span>{selected ? "Added to Quote List" : "Add Grade to Quote"}</span>
    </button>
  );
}
