"use client";
import Image from "next/image";
import { useState } from "react";
import { Quote, ArrowRight } from "./Icons";

const TAGS = ["Family", "Divorce", "Child Custody", "Domestic Violence"];

const TESTIMONIALS = [
  {
    tag: "Family",
    body: "Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn’t be where we are today without her. The entire Ellis Family Law team — from Autumn to paralegals to office staff — consistently goes above and beyond for their clients. I can’t recommend Autumn and Ellis Family Law enough. Thank you!",
    name: "Mary",
    role: "Family Law Client",
  },
  {
    tag: "Family",
    body: "We highly recommend the legal services of attorney Buckley. Attorney Buckley has represented us in a very difficult family issue and we have been more than satisfied. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.",
    name: "David and Pam",
    role: "Family Law Clients",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-ink text-cream py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-20 w-[420px] h-[420px] rounded-full bg-gold/5 blur-3xl" aria-hidden="true" />

      <div className="relative max-w-page mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-5">Testimonials</p>
          <h2 className="heading-lg !text-cream">
            Hear What Our <span className="italic text-gold">Clients</span> Have to Say
          </h2>
        </div>

        {/* Category tags */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {TAGS.map((t, i) => (
            <button
              key={t}
              onClick={() => setActive(i % TESTIMONIALS.length)}
              className={`px-4 py-2 font-display uppercase tracking-wide2 text-[11px] border transition-colors ${
                i === active ? "bg-gold text-ink border-gold" : "border-cream/25 text-cream/80 hover:border-gold hover:text-gold"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 grid lg:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className={`relative bg-ink-soft/60 backdrop-blur p-8 lg:p-10 border border-cream/10 transition-all duration-300 ${
                i === active ? "ring-1 ring-gold/60" : ""
              }`}
            >
              <Quote className="w-8 h-8 fill-gold mb-5" />
              <blockquote className="font-serif text-lg sm:text-xl lg:text-[22px] leading-relaxed text-cream/90">
                {t.body}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4 pt-6 border-t border-cream/10">
                <Image
                  src="/images/avatar-placeholder.jpg"
                  alt=""
                  width={56}
                  height={56}
                  className="rounded-full object-cover"
                />
                <div>
                  <div className="font-display uppercase tracking-wide2 text-sm">{t.name}</div>
                  <div className="font-serif italic text-sm text-gold">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#" className="btn-outline-light">
            Read More Testimonials <ArrowRight className="w-4 h-4 stroke-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
