import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { InfrastructureGallery } from "../components/InfrastructureGallery";
import { executionPillars } from "../data/company";
import { ArrowRightIcon, CheckIcon, TruckIcon } from "../components/Icons";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Explore Indras Polymers warehousing capacity, 20,000 sq. ft. Puttuviki expansion, grade segregation, and dispatch logistics across Southern India.",
};

const capacityStages = [
  {
    value: "75 MT",
    label: "Initial Storage Capacity",
    note: "Foundational warehousing setup for regional polymer distribution.",
  },
  {
    value: "350 MT",
    label: "Scaled Stock Capacity",
    note: "Dedicated grade-wise inventory ensuring uninterrupted material flow.",
  },
  {
    value: "20,000 Sq. Ft.",
    label: "Puttuviki Facility Hub",
    note: "Purpose-built warehousing expansion for rapid Southern India dispatch.",
  },
];

export default function InfrastructurePage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="INFRASTRUCTURE"
        breadcrumb="Infrastructure"
        subtitle="Purpose-built warehousing, systematic grade segregation, and dedicated dispatch logistics across Southern India."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <FramedSubtitle>Facilities &amp; Logistics</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-5xl">
                INFRASTRUCTURE AND PLANS
              </h2>
              <p className="mt-5 text-base leading-8 text-[#5f5b57]">
                From an initial storage capacity of 75 tonnes to 350 tonnes and
                expanding to a 20,000 sq. ft. facility at Puttuviki, our
                infrastructure is purpose-built for efficient polymer raw
                material stocking, systematic grade segregation, and safe
                dispatch across Southern India.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/quote"
                className="btn-sweep inline-flex items-center gap-2 bg-[#00adee] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
              >
                <span>Schedule Material Supply</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Capacity Progression */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {capacityStages.map((stage, idx) => (
              <div
                key={stage.label}
                className={`border p-6 ${
                  idx === 2
                    ? "border-[#00adee] bg-[#12100f] text-white"
                    : "border-gray-200 bg-[#f4f7f9] text-[#12100f]"
                }`}
              >
                <p className="font-mono text-3xl font-bold text-[#00adee]">
                  {stage.value}
                </p>
                <h3 className="mt-2 text-base font-bold uppercase">
                  {stage.label}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    idx === 2 ? "text-white/75" : "text-[#5f5b57]"
                  }`}
                >
                  {stage.note}
                </p>
              </div>
            ))}
          </div>

          {/* Photo Gallery */}
          <div className="mt-12">
            <InfrastructureGallery />
          </div>

          {/* Operations & 5 Pillars */}
          <div className="mt-14 grid gap-8 border-t border-gray-200 pt-12 lg:grid-cols-2">
            <div className="flex flex-col justify-between border border-gray-200 bg-[#f4f7f9] p-8">
              <div>
                <div className="flex h-12 w-12 items-center justify-center bg-[#12100f] text-[#00adee]">
                  <TruckIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-black uppercase text-[#12100f]">
                  OPERATIONAL STRENGTH
                </h3>
                <p className="mt-4 text-base leading-8 text-[#5f5b57]">
                  Our warehouse operations and logistics coordination ensure
                  uninterrupted material flow for industrial clients. Every
                  consignment is handled by a trained dispatch team with strict
                  adherence to order accuracy and safe transport.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="btn-sweep inline-flex items-center gap-2 bg-[#00adee] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
                >
                  <span>Contact Our Dispatch Team</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="border border-gray-200 bg-[#12100f] p-8 text-white">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00adee]">
                Execution Standards
              </p>
              <h3 className="mt-2 text-2xl font-black uppercase text-white">
                FIVE PILLARS OF EXECUTION
              </h3>
              <ul className="mt-6 space-y-4">
                {executionPillars.map((pillar, index) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-4 border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-white/90 sm:text-base"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#00adee] font-mono text-xs font-bold text-[#12100f]">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="flex-1">{pillar}</span>
                    <span className="font-mono text-xs text-white/40">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
