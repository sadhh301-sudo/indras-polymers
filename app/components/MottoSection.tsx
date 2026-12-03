import { FramedSubtitle } from "./FramedSubtitle";

export function MottoSection() {
  return (
    <section
      className="relative bg-cover bg-center py-20 md:py-28"
      style={{
        backgroundImage:
          "url('https://indraspolymers.com/assets/images/background/bg-10.jpg')",
      }}
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="bg-[#0000008c] p-8 sm:p-12 md:p-14">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-7 lg:col-start-6">
              <FramedSubtitle>Our Motto</FramedSubtitle>
              <h2 className="mt-5 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-[56px] md:leading-[1.12]">
                LEARN, IMPROVISE, OVERCOME
              </h2>
              <p className="mt-6 text-justify text-base font-medium leading-8 text-[#9a9693]">
                We began to grow as our annual lifting of material expanded
                year by year. In the year 2010 Mr. Kumar Palanisamy joined the
                company, he paved the way to enhance the Polyethylene (PE)
                market, without losing the Polypropylene (PP) market. In the
                year 2016, Mr. Saravanan Palanisamy joined the company, with his
                constant workmanship and with all the delegate representatives;
                we positioned ourselves as a leading material seller of Reliance
                Industries Limited. As a way of adding a feather to our cap, we
                received Consistent Performer for the year 2016 from Reliance
                Industries Limited in Madras Region. We usual rank within the
                top five positions as a material purchaser of Reliance
                Industries Limited, Madras Region.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
