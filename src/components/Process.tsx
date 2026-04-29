import { ArrowRight } from "./Icons";

const STEPS = [
  { n: "01", title: "Consult",  body: "When you have your first consultation with our firm, you will personally speak with Gray Ellis or another senior level attorney to tell your story." },
  { n: "02", title: "Match",    body: "From there, you will work with one lawyer for the duration of your case. You will not get passed to a junior associate or be lost in the shuffle." },
  { n: "03", title: "Advocate", body: "We aim to ensure that you can face the future from a position of strength and hope, with counsel that respects what is at stake in your life." },
];

export default function Process() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="max-w-page mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-5">Our Approach</p>
          <h2 className="heading-lg text-ink">
            Close Attention To <span className="italic text-gold">What You Need</span>
          </h2>
        </div>

        <div className="mt-16 relative">
          {/* connector line */}
          <div className="hidden lg:block absolute top-8 left-[16.66%] right-[16.66%] h-px bg-gold/40" aria-hidden="true" />

          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative">
            {STEPS.map((s) => (
              <li key={s.n} className="text-center px-2">
                <div className="relative inline-flex items-center justify-center mx-auto">
                  <span className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-cream border border-gold/40 font-serif text-[28px] text-gold">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-5 font-display uppercase tracking-wide2 text-[18px] text-ink">{s.title}</h3>
                <p className="body text-ink/70 mt-4 max-w-sm mx-auto">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <a href="#" className="btn-outline">
            Learn More About Us <ArrowRight className="w-4 h-4 stroke-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
