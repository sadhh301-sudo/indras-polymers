"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";

const infrastructurePhotos = [
  {
    src: "https://indraspolymers.com/assets/images/infrastructure01.jpg",
    alt: "Indras Polymers warehouse facility 1",
  },
  {
    src: "https://indraspolymers.com/assets/images/infrastructure02.jpg",
    alt: "Indras Polymers warehouse facility 2",
  },
  {
    src: "https://indraspolymers.com/assets/images/infrastructure03.jpg",
    alt: "Indras Polymers storage and logistics 3",
  },
  {
    src: "https://indraspolymers.com/assets/images/infrastructure04.jpg",
    alt: "Indras Polymers dispatch operations 4",
  },
];

const pillars = [
  "Quality Assurance across every batch",
  "Dedicated Stock & Grade Availability",
  "Safe Material Handling & Storage",
  "Dedicated Dispatch Team for On-Time Delivery",
  "Effective Logistics & Transportation Network",
];

export default function InfrastructurePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  function prevPhoto() {
    setActiveIndex(
      (prev) =>
        (prev - 1 + infrastructurePhotos.length) % infrastructurePhotos.length
    );
  }

  function nextPhoto() {
    setActiveIndex((prev) => (prev + 1) % infrastructurePhotos.length);
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="INFRASTRUCTURE" breadcrumb="INFRASTRUCTURE" />

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <FramedSubtitle>Facilities &amp; Logistics</FramedSubtitle>
            <h2 className="mt-5 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-5xl">
              INFRASTRUCTURE AND PLANS
            </h2>

            <p className="mt-6 text-justify text-base leading-8 text-[#797672]">
              From an initial storage capacity of 75 tonnes to 350 tonnes and
              expanding to a 20,000 sq. ft. facility at Puttuviki, our
              infrastructure is purpose-built for efficient polymer raw material
              stocking, systematic grade segregation, and safe dispatch across
              Southern India.
            </p>

            {/* Photo Carousel */}
            <div className="relative mt-10 overflow-hidden border border-gray-200 bg-[#12100f]">
              <img
                src={infrastructurePhotos[activeIndex].src}
                alt={infrastructurePhotos[activeIndex].alt}
                className="h-[320px] w-full object-cover sm:h-[420px] md:h-[500px]"
              />

              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Previous facility image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white text-xl font-bold text-[#181614] shadow transition hover:bg-[#00adee] hover:text-white"
              >
                ←
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Next facility image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white text-xl font-bold text-[#181614] shadow transition hover:bg-[#00adee] hover:text-white"
              >
                →
              </button>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {infrastructurePhotos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`overflow-hidden border-2 transition ${
                    index === activeIndex
                      ? "border-[#00adee]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-20 w-full object-cover sm:h-24"
                  />
                </button>
              ))}
            </div>

            {/* Operations & 5 Pillars */}
            <div className="mt-14 grid gap-10 border-t border-gray-200 pt-12 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-black uppercase text-[#181614]">
                  OPERATIONAL STRENGTH
                </h3>
                <p className="mt-4 text-justify text-base leading-8 text-[#797672]">
                  Our warehouse operations and logistics coordination ensure
                  uninterrupted material flow for industrial clients. Every
                  consignment is handled by a trained dispatch team with strict
                  adherence to order accuracy and safe transport.
                </p>
                <Link
                  href="/contact"
                  className="btn-sweep mt-8 inline-block bg-[#00adee] px-10 py-4 text-sm font-bold uppercase tracking-wider text-white transition"
                >
                  CONTACT OUR TEAM
                </Link>
              </div>

              <div className="bg-[#f7f7f7] p-8">
                <h3 className="text-xl font-black uppercase text-[#181614]">
                  FIVE PILLARS OF EXECUTION
                </h3>
                <ul className="mt-5 space-y-3">
                  {pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-start gap-3 text-base font-medium text-[#797672]"
                    >
                      <span className="font-bold text-[#00adee]">✓</span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
