"use client";

import { useState } from "react";
import Image from "next/image";
import { infrastructurePhotos } from "../data/company";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

export function InfrastructureGallery() {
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

  const current = infrastructurePhotos[activeIndex];

  return (
    <div>
      <div className="relative overflow-hidden border border-gray-200 bg-[#12100f]">
        <div className="relative h-[300px] w-full sm:h-[420px] md:h-[520px]">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12100f] via-[#12100f]/75 to-transparent p-5 sm:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
              Facility View 0{activeIndex + 1} / 0{infrastructurePhotos.length}
            </p>
            <p className="mt-1 text-sm font-medium text-white sm:text-base">
              {current.caption}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={prevPhoto}
          aria-label="Previous facility image"
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#12100f]/80 text-white backdrop-blur transition hover:border-[#00adee] hover:bg-[#00adee]"
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={nextPhoto}
          aria-label="Next facility image"
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#12100f]/80 text-white backdrop-blur transition hover:border-[#00adee] hover:bg-[#00adee]"
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {infrastructurePhotos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative h-24 overflow-hidden border-2 transition sm:h-28 ${
              index === activeIndex
                ? "border-[#00adee]"
                : "border-transparent opacity-65 hover:opacity-100"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
