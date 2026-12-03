import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Indras Polymers | Top Management in the Plastics",
  description:
    "Indras Polymers serves commercial and industrial manufacturers across Southern India with Polypropylene (PP, PPCP) and Polyethylene (HDPE, LDPE, LLDPE) polymer raw materials, masterbatches, and compounds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-[#797672]">
        {children}
      </body>
    </html>
  );
}
