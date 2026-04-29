"use client";
import { CheckCircle, ArrowRight } from "./Icons";

const POINTS = [
  "Stay up to date on changes in North Carolina law",
  "Get specialist legal insights to your most pressing family law questions",
  "Access exclusive guides and resources you won’t find anywhere else",
];

export default function Newsletter() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="max-w-page mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <p className="eyebrow mb-5">Newsletter Signup</p>
          <h2 className="heading-lg text-ink">
            Ex Files <span className="italic text-gold">featuring</span> Pour Decisions
          </h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 body text-ink/80">
                <CheckCircle className="w-5 h-5 stroke-gold mt-1 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="body italic text-ink/70 mt-8 border-l-2 border-gold pl-4">
            And for a fun twist: don’t miss our “Pour Decisions” section, featuring wine tips from our lawyer-wine specialist Deer Designer!
          </p>
        </div>

        <form className="bg-offwhite border border-gold/30 p-6 sm:p-8 lg:p-10 shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <p className="eyebrow mb-6">Join the list</p>
          <div className="space-y-5">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input
                type="text"
                placeholder="Enter your Name"
                className="w-full bg-transparent border-b border-ink/20 focus:border-gold py-3 font-serif text-lg placeholder:text-ink/40 outline-none transition-colors"
              />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full bg-transparent border-b border-ink/20 focus:border-gold py-3 font-serif text-lg placeholder:text-ink/40 outline-none transition-colors"
              />
            </label>
          </div>
          <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
            Subscribe Now <ArrowRight className="w-4 h-4 stroke-current" />
          </button>
          <p className="font-serif text-xs text-ink/50 mt-4">
            By subscribing you agree to our privacy policy. No spam, unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}
