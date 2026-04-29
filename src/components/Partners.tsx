import Image from "next/image";
import { ArrowRight } from "./Icons";

const PARTNERS = [
  { name: "Gray Ellis",        role: "Managing Partner", img: "/images/partner-1.jpg" },
  { name: "Amanda C. Knight",  role: "Partner",          img: "/images/partner-2.jpg" },
  { name: "Autumn D. Osbourne",role: "Partner",          img: "/images/partner-3.jpg" },
];

export default function Partners() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="max-w-page mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-5">Our Team</p>
          <h2 className="heading-lg text-ink">
            Meet Our <span className="italic text-gold">Partners</span>
          </h2>
          <p className="body text-ink/70 mt-5">
            Get to know the experienced leaders guiding our firm with strength, strategy, and a commitment to exceptional client service.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {PARTNERS.map((p) => (
            <article key={p.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                <Image
                  src={p.img}
                  alt={`Portrait of ${p.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
              <div className="mt-5 text-center">
                <h3 className="font-display uppercase tracking-wide2 text-[15px] text-ink">{p.name}</h3>
                <p className="font-serif italic text-base text-gold mt-1">{p.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#" className="btn-outline">
            Meet All Attorneys <ArrowRight className="w-4 h-4 stroke-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
