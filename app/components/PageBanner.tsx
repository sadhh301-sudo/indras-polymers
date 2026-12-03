import Link from "next/link";

export function PageBanner({
  title,
  breadcrumb,
}: {
  title: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#12100f] py-20 text-center md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{
          backgroundImage:
            "url('https://indraspolymers.com/assets/images/background/bg-11.jpg')",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="mx-auto inline-block bg-black/75 px-8 py-4 md:px-14 md:py-5">
          <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-[70px] md:leading-[1.05]">
            {title}
          </h1>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-2 border-[3px] border-[#00adee] bg-[#12100f]/80 px-6 py-2 text-sm font-bold uppercase tracking-wider text-white">
            <Link href="/" className="transition hover:text-[#00adee]">
              HOME
            </Link>
            <span className="text-[#00adee]">-</span>
            <span>{breadcrumb}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
