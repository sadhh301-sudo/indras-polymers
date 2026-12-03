import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HeroQuickLookup } from "./components/HeroQuickLookup";
import { InteractivePolymerFinder } from "./components/InteractivePolymerFinder";
import {
  companyInfo,
  executionPillars,
  trustMetrics,
  uniqueHighlights,
} from "./data/company";
import {
  ArrowRightIcon,
  AwardIcon,
  CheckIcon,
  LayersIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "./components/Icons";

export const metadata: Metadata = {
  title: "Indras Polymers | Polymer Raw Materials, Masterbatches & Compounds",
  description:
    "Indras Polymers serves commercial and industrial manufacturers across Southern India with Polypropylene (PP, PPCP) and Polyethylene (HDPE, LDPE, LLDPE) polymer raw materials, masterbatches, and compounds.",
};

const materialPillars = [
  {
    title: "Virgin Polymer Resins",
    badge: "34 Grades · PP, PPCP, HDPE, LDPE, LLDPE",
    description:
      "Consistent Reliance Industries Limited grades for injection molding, blown/cast films, woven sacks, blow molding, and lamination.",
    image: "/images/brand/hero-pellets.jpg",
    alt: "Virgin thermoplastic polymer resin pellets",
    href: "/products?category=Resin",
  },
  {
    title: "Colour & Additive Masterbatches",
    badge: "Custom Dispersion Formulations",
    description:
      "High-opacity colour concentrates and functional additive masterbatches engineered for smooth dosing and consistent colour.",
    image: "/images/brand/masterbatch-trays.jpg",
    alt: "Polymer colour masterbatch inspection trays",
    href: "/products?category=Masterbatch",
  },
  {
    title: "Engineered Polymer Compounds",
    badge: "Application-Specific Blends",
    description:
      "Customized polymer compound solutions tailored to demanding industrial rigidity, impact strength, and production requirements.",
    image: "/images/brand/injection-molding.jpg",
    alt: "Precision plastic injection molding line",
    href: "/products?category=Compound",
  },
];

const applicationSectors = [
  {
    sector: "Packaging & Lamination Films",
    grades: "PP H100EY · LDPE J24FS040 · LLDPE JF19010",
    detail: "Snack food wraps, garment bags, milk & edible oil pouches, slip & non-slip lamination.",
    query: "Film",
  },
  {
    sector: "Housewares & Thin-Wall Containers",
    grades: "PP H200MK · PP SR250NS · HDPE HD50MA180",
    detail: "High-clarity household articles, storage bins, lids, and fast-cycle thin-wall molding.",
    query: "HOUSE",
  },
  {
    sector: "Furniture, Crates & Rigid Industrial",
    grades: "PP AM120N · PPCP MI3530 · HDPE M60075",
    detail: "Industrial furniture, luggage shells, heavy-duty crates, and high-impact pails.",
    query: "FURNITURE",
  },
  {
    sector: "Woven Sacks, Fabrics & Monofilaments",
    grades: "PP H030SG",
    detail: "High-tenacity raffia tapes, woven sacks, industrial fabrics, and monofilament extrusion.",
    query: "WOVEN",
  },
  {
    sector: "Medical & Precision Clarity",
    grades: "PP H200MK · PPCP SRM250NC · SRM100NC",
    detail: "Syringes, optical-clarity rigid containers, and chemically resistant molded parts.",
    query: "SYRINGES",
  },
  {
    sector: "Blow Molding & Agricultural Drip",
    grades: "HDPE B56003 · LLDPE JD22010 · JD19010",
    detail: "Lamitube co-extrusion, blow-molded containers up to 20L, and drip irrigation laterals.",
    query: "Drip",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      {/* 1. Full-Bleed Atmospheric Split Hero */}
      <section className="relative overflow-hidden bg-[#12100f] text-white">
        <Image
          src="/images/brand/hero-pellets.jpg"
          alt="Virgin polymer resin pellets in industrial studio lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-55 sm:opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12100f] via-[#12100f]/90 to-[#12100f]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100f] via-transparent to-[#12100f]/40" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Hero Headline Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00adee]/40 bg-[#12100f]/80 px-4 py-1.5 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#00adee]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#00adee]">
                  Top Management in the Plastics · Est. 1990s
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Precision Polymer Supply for{" "}
                <span className="text-[#00adee]">Modern Manufacturing</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Serving 250+ commercial and industrial manufacturers across{" "}
                {companyInfo.region} with virgin PP, PPCP, HDPE, LDPE, and
                LLDPE resins, colour masterbatches, and custom compounds.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00adee] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#00adee]/25 transition hover:bg-white hover:text-[#12100f]"
                >
                  <span>Browse Polymer Catalog</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#12100f]/70 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur transition hover:border-[#00adee] hover:text-[#00adee]"
                >
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>

            {/* Interactive Quick Grade Lookup Card */}
            <div className="lg:col-span-5">
              <HeroQuickLookup />
            </div>
          </div>

          {/* Integrated Metrics Strip */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-[#12100f]/75 px-5 py-4 backdrop-blur-md"
              >
                <p className="font-mono text-2xl font-bold text-[#00adee] sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-white">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs text-white/60">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Three Core Material Pillars (Visual Photo Cards) */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#008fc7]">
                Core Product Divisions
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#12100f] sm:text-4xl">
                One-Stop Polymer Spectrum
              </h2>
            </div>
            <Link
              href="/product-details"
              className="text-xs font-bold uppercase tracking-wider text-[#008fc7] hover:underline"
            >
              View Technical Datasheets →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {materialPillars.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-[#12100f] text-white transition hover:-translate-y-1 hover:border-[#00adee] hover:shadow-2xl"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12100f] via-[#12100f]/25 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#12100f]/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00adee] backdrop-blur">
                    {pillar.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white transition group-hover:text-[#00adee]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-white/75">
                      {pillar.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                    <span>Explore Division</span>
                    <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Polymer Family & Grade Explorer */}
      <InteractivePolymerFinder />

      {/* 4. Industries & Applications Grid */}
      <section className="bg-[#12100f] py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00adee]">
                Application Coverage
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Built for Every Processing Line
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/70">
              Right material for the right product at the right production
              measure across six core manufacturing sectors.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {applicationSectors.map((item) => (
              <Link
                key={item.sector}
                href={`/products?q=${encodeURIComponent(item.query)}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#00adee] hover:bg-white/[0.06]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#00adee]">
                    {item.grades}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-white transition group-hover:text-[#00adee]">
                    {item.sector}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white/80 group-hover:text-[#00adee]">
                  <span>Filter Matching Grades</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Warehousing, Dispatch & Why Indras Polymers */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Warehouse Visual Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#12100f] shadow-xl">
                <div className="relative h-72 w-full sm:h-96">
                  <Image
                    src="/images/brand/warehouse-hub.jpg"
                    alt="Indras Polymers 20,000 sq. ft. Puttuviki warehouse hub"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12100f] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                        75 MT → 350 MT → 20,000 Sq. Ft.
                      </span>
                      <h3 className="mt-1 text-xl font-black text-white">
                        Puttuviki Logistics &amp; Storage Hub
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/10 p-5 text-center text-white">
                  <div className="px-2">
                    <LayersIcon className="mx-auto h-5 w-5 text-[#00adee]" />
                    <p className="mt-2 font-mono text-sm font-bold">350 MT</p>
                    <p className="text-[11px] text-white/60">Ready Stock</p>
                  </div>
                  <div className="px-2">
                    <TruckIcon className="mx-auto h-5 w-5 text-[#00adee]" />
                    <p className="mt-2 font-mono text-sm font-bold">Dedicated</p>
                    <p className="text-[11px] text-white/60">Dispatch Team</p>
                  </div>
                  <div className="px-2">
                    <ShieldCheckIcon className="mx-auto h-5 w-5 text-[#00adee]" />
                    <p className="mt-2 font-mono text-sm font-bold">Assured</p>
                    <p className="text-[11px] text-white/60">Batch Quality</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths & Execution Pillars */}
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#008fc7]">
                Why Indras Polymers
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#12100f] sm:text-4xl">
                Operational Scale Backed by Reliable Dispatch
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5f5b57]">
                {companyInfo.summary}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {uniqueHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-gray-200 bg-[#f4f7f9] p-4 text-sm font-medium leading-6 text-[#12100f]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#00adee] text-white">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {executionPillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#5f5b57]"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Reliance Heritage & Conversion Card */}
      <section className="bg-[#f4f7f9] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="overflow-hidden rounded-3xl bg-[#12100f] text-white shadow-2xl">
            <div className="grid lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00adee]/40 bg-[#00adee]/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                  <AwardIcon className="h-4 w-4" />
                  <span>Reliance Industries Limited · Consistent Performer 2016</span>
                </div>

                <h2 className="mt-5 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                  Learn, Improvise, Overcome
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
                  With leadership milestones in 2010 (Mr. Kumar Palanisamy
                  expanding our Polyethylene market) and 2016 (Mr. Saravanan
                  Palanisamy strengthening our Madras Region supply network),
                  Indras Polymers consistently ranks among the top five
                  purchasers of Reliance Industries Limited in the Madras Region.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00adee] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#12100f]"
                  >
                    <span>Request Polymer Pricing</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#00adee] hover:text-[#00adee]"
                  >
                    <span>Our Story &amp; Leadership</span>
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[260px] lg:col-span-5">
                <Image
                  src="/images/brand/dispatch-bay.jpg"
                  alt="Indras Polymers dispatch loading bay"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#12100f] via-transparent to-transparent lg:block hidden" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
