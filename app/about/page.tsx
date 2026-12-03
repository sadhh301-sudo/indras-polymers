import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { MottoSection } from "../components/MottoSection";

export const metadata: Metadata = {
  title: "About | Indras Polymers",
  description:
    "Learn about Indras Polymers, our Reliance Industries Limited partnership, vision, mission, values, and leadership principles.",
};

const values = [
  "Customer-first mindset built on trust and reliability.",
  "Consistent quality across every polymer grade delivered.",
  "Transparent communication and responsive technical guidance.",
  "Continuous improvement in warehousing and logistics.",
];

const leadershipPrinciples = [
  "Earn customer trust through consistent delivery and grade availability.",
  "Support manufacturers with the right raw material for every product.",
  "Lead with operational discipline and accountable dispatch teams.",
  "Grow alongside our partners across Southern India.",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="ABOUT" breadcrumb="ABOUT" />

        {/* Company Profile */}
        <section className="bg-white pb-12 pt-20 md:pt-24">
          <div className="mx-auto max-w-7xl px-5">
            <FramedSubtitle>Who We Are</FramedSubtitle>
            <h2 className="mt-5 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-5xl">
              INDRAS POLYMERS
            </h2>

            <div className="mt-6 space-y-5 text-justify text-base leading-8 text-[#797672]">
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
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="bg-[#f7f7f7] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <FramedSubtitle>Direction</FramedSubtitle>
            <h2 className="mt-5 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-4xl">
              VISION AND MISSION
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div className="border-t-4 border-[#00adee] bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-black uppercase text-[#181614]">
                  Our Vision
                </h3>
                <p className="mt-4 text-base leading-8 text-[#797672]">
                  To be the most trusted one-stop polymer raw material partner
                  for manufacturers across Southern India, delivering assured
                  quality, timely availability, and enduring value.
                </p>
              </div>

              <div className="border-t-4 border-[#00adee] bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-black uppercase text-[#181614]">
                  Our Mission
                </h3>
                <p className="mt-4 text-base leading-8 text-[#797672]">
                  To empower our 250+ industrial and commercial clients with the
                  right polymer grades, dedicated warehousing, and dependable
                  dispatch logistics that keep their production lines moving.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values & Leadership */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-black uppercase text-[#181614]">
                Our Values
              </h3>
              <ul className="mt-6 space-y-3">
                {values.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-7 text-[#797672]"
                  >
                    <span className="mt-0.5 font-bold text-[#00adee]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-black uppercase text-[#181614]">
                Our Leadership Principles
              </h3>
              <ul className="mt-6 space-y-3">
                {leadershipPrinciples.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-7 text-[#797672]"
                  >
                    <span className="mt-0.5 font-bold text-[#00adee]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <MottoSection />
      </main>

      <SiteFooter />
    </div>
  );
}
