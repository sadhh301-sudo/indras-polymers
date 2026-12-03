import Image from "next/image";
import { FramedSubtitle } from "./FramedSubtitle";
import { AwardIcon } from "./Icons";

export function MottoSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#12100f] py-20 md:py-28">
      <div className="bg-industrial-grid absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-white/10 bg-[#1a1816]">
              <div className="relative h-64 w-full sm:h-80">
                <Image
                  src="/images/brand/dispatch-bay.jpg"
                  alt="Indras Polymers dispatch loading bay and palletized resin stock"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12100f] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#00adee] text-[#12100f]">
                    <AwardIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#00adee]">
                      Reliance Industries Limited · Madras Region
                    </p>
                    <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-white">
                      Consistent Performer Award (2016)
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/75">
                      Ranked consistently within the top five positions as a
                      material purchaser of Reliance Industries Limited in the
                      Madras Region.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FramedSubtitle variant="dark">Our Motto</FramedSubtitle>
            <h2 className="mt-5 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl">
              LEARN, IMPROVISE, OVERCOME
            </h2>
            <p className="mt-6 text-base leading-8 text-white/80">
              We began to grow as our annual lifting of material expanded year
              by year. In the year 2010 Mr. Kumar Palanisamy joined the company,
              he paved the way to enhance the Polyethylene (PE) market, without
              losing the Polypropylene (PP) market. In the year 2016, Mr.
              Saravanan Palanisamy joined the company, with his constant
              workmanship and with all the delegate representatives; we
              positioned ourselves as a leading material seller of Reliance
              Industries Limited. As a way of adding a feather to our cap, we
              received Consistent Performer for the year 2016 from Reliance
              Industries Limited in Madras Region. We usual rank within the top
              five positions as a material purchaser of Reliance Industries
              Limited, Madras Region.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-2xl font-bold text-[#00adee]">
                  2010
                </p>
                <p className="mt-1 text-xs text-white/70">
                  PE Market Expansion
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#00adee]">
                  2016
                </p>
                <p className="mt-1 text-xs text-white/70">
                  RIL Top-5 Purchaser
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-2xl font-bold text-[#00adee]">
                  250+
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Long-Standing Clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
