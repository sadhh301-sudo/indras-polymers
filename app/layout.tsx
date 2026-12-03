import type { Metadata } from "next";
import { JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "./components/QuoteContext";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { QuoteFloatingBar } from "./components/QuoteFloatingBar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Indras Polymers | Top Management in the Plastics",
    template: "%s | Indras Polymers",
  },
  description:
    "Indras Polymers serves commercial and industrial manufacturers across Southern India with Polypropylene (PP, PPCP) and Polyethylene (HDPE, LDPE, LLDPE) polymer raw materials, masterbatches, and compounds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-[#5f5b57] selection:bg-[#00adee] selection:text-white">
        <QuoteProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <QuoteFloatingBar />
          <SiteFooter />
        </QuoteProvider>
      </body>
    </html>
  );
}
