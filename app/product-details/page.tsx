import type { Metadata } from "next";
import { PageBanner } from "../components/PageBanner";
import { ProductDetailsExplorer } from "../components/ProductDetailsExplorer";

export const metadata: Metadata = {
  title: "Polymer Grades & Technical Datasheets",
  description:
    "Explore technical polymer grade families (PP, PPCP, HDPE, LDPE, LLDPE), download product datasheets, and view industrial applications.",
};

export default function ProductDetailsCleanPage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="GRADES & DATASHEETS"
        breadcrumb="Product Details"
        subtitle="Technical grade specifications, PDF datasheets, and industrial application matrix across all polymer families."
      />
      <ProductDetailsExplorer />
    </div>
  );
}
