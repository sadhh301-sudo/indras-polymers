import Link from "next/link";
import Image from "next/image";

export function PageBanner({
  title,
  breadcrumb,
  subtitle,
}: {
  title: string;
  breadcrumb: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#12100f] py-14 md:py-20">
      <Image
        src="/images/brand/hero-pellets.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-right opacity-25"
      />
      <div className="bg-industrial-grid absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#12100f] via-[#12100f]/90 to-[#12100f]/55" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="border-l-4 border-[#00adee] pl-5 sm:pl-7">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white/70"
          >
            <Link href="/" className="text-[#00adee] transition hover:text-white">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <span className="text-white">{breadcrumb}</span>
          </nav>

          <h1 className="max-w-4xl text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
