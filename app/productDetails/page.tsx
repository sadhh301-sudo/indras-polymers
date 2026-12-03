import { redirect } from "next/navigation";

export default function LegacyProductDetailsRedirect() {
  redirect("/product-details");
}
