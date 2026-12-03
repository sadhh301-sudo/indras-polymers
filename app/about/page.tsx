import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { MottoSection } from "../components/MottoSection";
import {
  companyMilestones,
  companyValues,
  leadershipPrinciples,
} from "../data/company";
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from "../components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Indras Polymers, our Reliance Industries Limited partnership, vision, mission, values, and leadership principles.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="ABOUT INDRAS POLYMERS"
        breadcrumb="About"
        subtitle="Decades of polymer raw material expertise serving commercial and industrial plastic manufacturers across Southern India."
      />

      {/* Company Profile & Milestones */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FramedSubtitle>Who We Are</FramedSubtitle>
            <h2 className="mt-5 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-5xl">
              TRUSTED POLYMER SUPPLY PARTNER
            </h2>

            <div className="mt-6 space-y-5 text-base leading-8 text-[#5f5b57]">
              <p>
                Indras Polymers was established with a commitment to serve the
                raw material requirements of commercial and industrial plastic
                manufacturers across Southern India. Since our beginnings in
                the early 1990s through key milestones in 2003 and beyond, we
                have grown into a dependable partner for Polypropylene (PP,
                PPCP) and Polyethylene (HDPE, LDPE, LLDPE) resins.
              </p>
              <p>
                We assist our customers to discover, plan, and manage their
                production with a wide range of grades and ideas, ensuring they
                use the right material for the right product at the right
                production measure. As a leading material seller of Reliance
                Industries Limited in the Madras Region, we combine deep
                industry knowledge with reliable supply.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="btn-sweep inline-flex items-center gap-2 bg-[#00adee] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition"
              >
                <span>Browse Polymer Grades</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/infrastructure"
                className="inline-flex items-center gap-2 border border-gray-300 px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#12100f] transition hover:border-[#00adee] hover:text-[#00adee]"
              >
                <span>Our Infrastructure</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-gray-200 bg-[#f4f7f9] p-6 sm:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#008fc7]">
                Growth Timeline
              </p>
              <h3 className="mt-2 text-2xl font-black uppercase text-[#12100f]">
                KEY MILESTONES
              </h3>

              <div className="mt-6 space-y-5 border-l-2 border-[#00adee]/40 pl-6">
                {companyMilestones.map((item) => (
                  <div key={item.year} className="relative">
                    <span
                      className="absolute -left-[31px] top-1.5 h-3 w-3 border-2 border-[#00adee] bg-white"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#008fc7]">
                      {item.year}
                    </span>
                    <h4 className="mt-0.5 text-base font-bold text-[#12100f]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-[#5f5b57]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="bg-[#f4f7f9] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <FramedSubtitle>Direction</FramedSubtitle>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
            VISION AND MISSION
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="border border-gray-200 border-t-4 border-t-[#00adee] bg-white p-8 shadow-sm">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#008fc7]">
                01 / Vision
              </span>
              <h3 className="mt-2 text-2xl font-black uppercase text-[#12100f]">
                Our Vision
              </h3>
              <p className="mt-4 text-base leading-8 text-[#5f5b57]">
                To be the most trusted one-stop polymer raw material partner for
                manufacturers across Southern India, delivering assured quality,
                timely availability, and enduring value.
              </p>
            </div>

            <div className="border border-gray-200 border-t-4 border-t-[#12100f] bg-white p-8 shadow-sm">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#008fc7]">
                02 / Mission
              </span>
              <h3 className="mt-2 text-2xl font-black uppercase text-[#12100f]">
                Our Mission
              </h3>
              <p className="mt-4 text-base leading-8 text-[#5f5b57]">
                To empower our 250+ industrial and commercial clients with the
                right polymer grades, dedicated warehousing, and dependable
                dispatch logistics that keep their production lines moving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Leadership */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2">
          <div className="border border-gray-200 bg-[#f4f7f9] p-8">
            <div className="flex items-center gap-3">
              <ShieldCheckIcon className="h-6 w-6 text-[#00adee]" />
              <h3 className="text-2xl font-black uppercase text-[#12100f]">
                Our Values
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {companyValues.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-7 text-[#12100f]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-[#00adee] text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 bg-[#12100f] p-8 text-white">
            <div className="flex items-center gap-3">
              <ShieldCheckIcon className="h-6 w-6 text-[#00adee]" />
              <h3 className="text-2xl font-black uppercase text-white">
                Our Leadership Principles
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {leadershipPrinciples.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-7 text-white/85"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-[#00adee] text-[#12100f]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MottoSection />
    </div>
  );
}
