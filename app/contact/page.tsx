import type { Metadata } from "next";
import { PageBanner } from "../components/PageBanner";
import { FramedSubtitle } from "../components/FramedSubtitle";
import { ContactForm } from "../components/ContactForm";
import { companyInfo } from "../data/company";
import { MailIcon, MapPinIcon, PhoneIcon } from "../components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Indras Polymers in Coimbatore for Polypropylene, Polyethylene, Masterbatches, and Polymer Compound enquiries across Southern India.",
};

export default function ContactPage() {
  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title="CONTACT US"
        breadcrumb="Contact"
        subtitle="Reach our Coimbatore sales and dispatch team for polymer grade guidance, stock availability, and scheduling."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <FramedSubtitle>Contact for Help</FramedSubtitle>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-5xl">
              GET IN TOUCH WITH US
            </h2>
          </div>

          {/* Contact Info Blocks */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="border border-gray-200 bg-[#f4f7f9] p-8 transition hover:border-[#00adee]">
              <div className="flex h-12 w-12 items-center justify-center bg-[#12100f] text-[#00adee]">
                <PhoneIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-wide text-[#12100f]">
                Call Anytime
              </h3>
              <div className="mt-3 space-y-1 font-mono text-sm">
                <a
                  href={companyInfo.primaryPhoneHref}
                  className="block font-bold text-[#12100f] transition hover:text-[#00adee]"
                >
                  {companyInfo.phones[0]}
                </a>
                <a
                  href={companyInfo.secondaryPhoneHref}
                  className="block font-medium text-[#5f5b57] transition hover:text-[#00adee]"
                >
                  {companyInfo.phones[1]}
                </a>
              </div>
            </div>

            <div className="border border-gray-200 bg-[#f4f7f9] p-8 transition hover:border-[#00adee]">
              <div className="flex h-12 w-12 items-center justify-center bg-[#12100f] text-[#00adee]">
                <MailIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-wide text-[#12100f]">
                Write Email
              </h3>
              <a
                href={`mailto:${companyInfo.email}`}
                className="mt-3 block font-mono text-sm font-bold text-[#12100f] transition hover:text-[#00adee]"
              >
                {companyInfo.email}
              </a>
              <p className="mt-1 text-xs text-[#5f5b57]">
                Prompt response for B2B enquiries
              </p>
            </div>

            <div className="border border-gray-200 bg-[#f4f7f9] p-8 transition hover:border-[#00adee]">
              <div className="flex h-12 w-12 items-center justify-center bg-[#12100f] text-[#00adee]">
                <MapPinIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold uppercase tracking-wide text-[#12100f]">
                Office Location
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-[#12100f]">
                63, Shanmuga Nagar, Sri Nagar Extension, Coimbatore - 641001.
              </p>
            </div>
          </div>

          {/* Form + Map */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="border border-gray-200 bg-white p-6 shadow-sm sm:p-10 lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#008fc7]">
                Direct Enquiry
              </p>
              <h3 className="mt-1 text-2xl font-black uppercase text-[#12100f]">
                Send Us A Message
              </h3>
              <ContactForm />
            </div>

            <div className="flex flex-col border border-gray-200 bg-[#12100f] lg:col-span-5">
              <div className="border-b border-white/10 px-6 py-4">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                  Coimbatore · Tamil Nadu
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Indras Polymers Regional Office
                </p>
              </div>
              <iframe
                title="Indras Polymers Coimbatore Location"
                src="https://www.google.com/maps?q=Coimbatore,Tamil+Nadu+641001&output=embed"
                className="min-h-[380px] w-full flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
