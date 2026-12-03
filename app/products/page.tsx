import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBanner } from "../components/PageBanner";
import { ProductsCatalog } from "../components/ProductsCatalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse and filter Indras Polymers catalog across PP, PPCP, HDPE, LDPE, LLDPE polymer resins, masterbatches, and custom compounds.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="OUR PRODUCTS"
        breadcrumb="Products"
        subtitle="Filter across 34+ polymer grades, masterbatches, and custom compounds or build your multi-grade quote request."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-20 text-center font-mono text-sm text-[#5f5b57]">
            Loading polymer catalog...
          </div>
        }
      >
        <ProductsCatalog />
      </Suspense>
    </div>
  );
}
