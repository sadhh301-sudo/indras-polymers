"use client";

import { useState, type FormEvent } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("Sending message...");
    setIsError(false);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send message.");
      }

      setStatus("Message sent successfully!");
      form.reset();
    } catch (error) {
      setIsError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#797672]">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner title="CONTACT" breadcrumb="CONTACT" />

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="text-center">
              <FramedSubtitle>Contact for help</FramedSubtitle>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#181614] sm:text-5xl">
                GET IN TOUCH WITH US
              </h2>
            </div>

            {/* Contact Info Blocks */}
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="border border-gray-200 bg-[#f7f7f7] p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#00adee] text-2xl text-white">
                  ☎
                </div>
                <h3 className="mt-5 text-lg font-bold uppercase text-[#181614]">
                  Call Anytime
                </h3>
                <a
                  href="tel:9003652225"
                  className="mt-2 block text-base font-medium text-[#797672] transition hover:text-[#00adee]"
                >
                  +91 9003652225
                </a>
                <p className="mt-1 text-sm text-[#797672]">+91 99443 59911</p>
              </div>

              <div className="border border-gray-200 bg-[#f7f7f7] p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#00adee] text-2xl text-white">
                  ✉
                </div>
                <h3 className="mt-5 text-lg font-bold uppercase text-[#181614]">
                  Write Email
                </h3>
                <a
                  href="mailto:indraspolymer@yahoo.com"
                  className="mt-2 block text-base font-medium text-[#797672] transition hover:text-[#00adee]"
                >
                  indraspolymer@yahoo.com
                </a>
              </div>

              <div className="border border-gray-200 bg-[#f7f7f7] p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#00adee] text-2xl text-white">
                  📍
                </div>
                <h3 className="mt-5 text-lg font-bold uppercase text-[#181614]">
                  Location
                </h3>
                <p className="mt-2 text-base font-medium leading-7 text-[#797672]">
                  63, Shanmuga Nagar, Sri Nagar Extension, Coimbatore - 641001.
                </p>
              </div>
            </div>

            {/* Contact Form + Map */}
            <div className="mt-14 grid gap-10 lg:grid-cols-2">
              <div className="border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
                <h3 className="text-2xl font-black uppercase text-[#181614]">
                  Send Us A Message
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your full name"
                      className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#181614]">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your polymer requirements..."
                      className="w-full border border-gray-300 px-4 py-3 text-[#181614] outline-none focus:border-[#00adee]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sweep w-full bg-[#00adee] px-8 py-4 text-[15px] font-bold uppercase tracking-wider text-white transition"
                  >
                    SEND MESSAGE
                  </button>

                  {status && (
                    <p
                      className={`text-sm font-semibold ${
                        isError ? "text-red-600" : "text-[#00adee]"
                      }`}
                    >
                      {status}
                    </p>
                  )}
                </form>
              </div>

              <div className="min-h-[380px] overflow-hidden border border-gray-200">
                <iframe
                  title="Indras Polymers Coimbatore Location"
                  src="https://www.google.com/maps?q=Coimbatore,Tamil+Nadu+641001&output=embed"
                  className="h-full min-h-[380px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
