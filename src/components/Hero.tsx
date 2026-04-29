import Image from "next/image";
import { PhoneIcon, ArrowRight, Star } from "./Icons";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <Image
        src="/images/hero-family.jpg"
        alt=""
        priority
        fill
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <div className="relative max-w-page mx-auto px-5 sm:px-8 pt-24 pb-32 sm:pt-28 sm:pb-40 lg:pt-36 lg:pb-48 text-cream">
        <div className="max-w-2xl">
          <p className="eyebrow !text-gold mb-6">Ellis Family Law · Established 2002</p>
          <h1 className="heading-xl !text-cream font-serif">
            Your Future <span className="italic text-gold">Starts</span> Here
          </h1>
          <p className="body !text-cream/85 mt-6 max-w-xl">
            Divorce & Family Law Attorneys serving Durham, Raleigh, Cary, the Triangle, and throughout North Carolina.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href="tel:9196269148" className="btn-primary">
              <PhoneIcon className="w-4 h-4 stroke-current" /> Call Now
            </a>
            <a href="#contact" className="btn-outline-light">
              Schedule a Consultation <ArrowRight className="w-4 h-4 stroke-current" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom badge bar */}
      <div className="relative bg-ink-soft border-t border-gold/30">
        <div className="max-w-page mx-auto px-5 sm:px-8 py-4 flex items-center justify-center gap-3 text-cream">
          <Star className="w-3 h-3 text-gold" />
          <p className="font-display uppercase tracking-wide2 text-[11px] sm:text-xs text-center">
            Led By Board Certified Specialists In Family Law
          </p>
          <Star className="w-3 h-3 text-gold" />
        </div>
      </div>
    </section>
  );
}
