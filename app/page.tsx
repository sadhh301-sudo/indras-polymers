"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { FramedSubtitle } from "./components/FramedSubtitle";
import { MottoSection } from "./components/MottoSection";

const heroSlides = [
  {
    image: "https://indraspolymers.com/assets/images/main-slider/image-1.jpg",
    alt: "Hands holding polymer raw material pellets",
    showContent: true,
  },
  {
    image: "https://indraspolymers.com/assets/images/main-slider/image-2.jpg",
    alt: "Polymer manufacturing and warehousing",
    showContent: false,
  },
  {
    image: "https://indraspolymers.com/assets/images/main-slider/image-3.jpg",
    alt: "Industrial plastic raw materials",
    showContent: false,
  },
];

const uniqueHighlights = [
  "Vast experience and top management in the plastics raw material business.",
  "A long-standing relationship with over 250+ customers.",
  "State-of-the-art infrastructure with warehouses.",
  "A dedicated dispatch team that assures safe delivery of all orders.",
  "One-stop shop for an entire spectrum of polymers.",
  "Effective logistics management coupled with an efficient transportation system.",
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  function prevSlide() {
    setActiveSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }

  function nextSlide() {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Banner Slider */}
        <section className="relative h-[440px] overflow-hidden bg-[#12100f] sm:h-[520px] md:h-[620px]">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === activeSlide
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25" />

              {slide.showContent && (
                <div className="absolute inset-0 flex items-center justify-center px-5">
                  <div className="mx-auto max-w-5xl text-center">
                    <div className="bg-black px-6 py-4 sm:px-10 sm:py-5 md:px-14 md:py-6">
                      <h1 className="text-2xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-[54px] md:leading-[1.15]">
                        TOP MANAGEMENT IN THE PLASTICS
                      </h1>
                    </div>
                    <div className="mt-8">
                      <Link
                        href="/quote"
                        className="btn-sweep inline-block bg-[#00adee] px-12 py-5 text-[15px] font-bold uppercase tracking-wider text-white transition"
                      >
                        GET A QUOTE
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Slider Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white text-xl font-bold text-[#181614] shadow transition hover:bg-[#00adee] hover:text-white sm:left-8"
          >
            ←
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white text-xl font-bold text-[#181614] shadow transition hover:bg-[#00adee] hover:text-white sm:right-8"
          >
            →
          </button>
        </section>

        {/* Welcome Section */}
        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <FramedSubtitle>Welcome to Indras Polymers</FramedSubtitle>

            <h2 className="mt-6 max-w-4xl text-3xl font-black uppercase leading-tight tracking-[-0.02em] text-[#181614] sm:text-5xl md:text-[60px] md:leading-[70px]">
              WHAT MAKES INDRAS POLYMERS UNIQUE?
            </h2>

            <p className="mt-6 max-w-4xl text-[18px] font-medium leading-[34px] text-[#797672]">
              We proudly serve the raw material needs of different commercial
              and industrial manufacturers in Southern India.
            </p>

            <ul className="mt-8 space-y-3">
              {uniqueHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 text-[18px] font-medium leading-[34px] text-[#797672]"
                >
                  <span className="mt-1 shrink-0 text-lg font-bold text-[#00adee]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#00adee] py-16 md:py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center">
            <h3 className="max-w-3xl text-2xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl md:text-[50px] md:leading-[58px]">
              LOOKING FOR ASSURED QUALITY OF RAW MATERIALS?
            </h3>
            <Link
              href="/contact"
              className="shrink-0 bg-white px-12 py-5 text-[15px] font-bold uppercase tracking-wider text-[#181614] transition hover:bg-[#12100f] hover:text-[#00adee]"
            >
              CONTACT US
            </Link>
          </div>
        </section>

        {/* Our Motto / Facts Section */}
        <MottoSection />
      </main>

      <SiteFooter />
    </div>
  );
}
