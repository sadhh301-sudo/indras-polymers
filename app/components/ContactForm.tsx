"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "./Icons";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus("Sending your message...");
    setIsError(false);
    setIsSuccess(false);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: "Contact Enquiry",
          name: formData.get("name"),
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send message.");
      }

      setIsSuccess(true);
      setStatus("Message sent successfully! Our team will reach out shortly.");
      form.reset();
    } catch (error) {
      setIsError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            placeholder="Enter your full name"
            className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
          >
            Company Name
          </label>
          <input
            id="contact-company"
            type="text"
            name="company"
            placeholder="Your manufacturing company"
            className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            placeholder="+91 90000 00000"
            className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#12100f]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your polymer grade requirements, application, or delivery schedule..."
          className="w-full border border-gray-300 bg-[#f4f7f9] px-4 py-3 text-sm text-[#12100f] outline-none transition focus:border-[#00adee] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-sweep inline-flex w-full items-center justify-center gap-2 bg-[#00adee] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
        {!isSubmitting && <ArrowRightIcon className="h-4 w-4" />}
      </button>

      {status && (
        <div
          role="status"
          className={`flex items-start gap-2.5 border p-4 text-sm font-semibold ${
            isError
              ? "border-red-300 bg-red-50 text-red-700"
              : isSuccess
                ? "border-[#00adee]/40 bg-[#00adee]/10 text-[#12100f]"
                : "border-gray-200 bg-[#f4f7f9] text-[#5f5b57]"
          }`}
        >
          {isSuccess && (
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00adee]" />
          )}
          <span>{status}</span>
        </div>
      )}
    </form>
  );
}
