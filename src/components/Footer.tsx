import { MapPin, PhoneIcon } from "./Icons";

const OFFICES = [
  { city: "Durham Office",      lines: ["3511 Shannon Road Suite 150", "Durham, NC 27707"] },
  { city: "Cary Office",        lines: ["201 Shannon Oaks Circle Suite 100", "Cary, NC 27511"] },
  { city: "Wake Forest Office", lines: ["1740 Heritage Center Drive Suite 202", "Wake Forest, NC 27587"] },
  { city: "Pittsboro Office",   lines: ["27 Hillsboro Street", "Pittsboro, NC 27312"] },
];

const FAMILY_LAW = ["Divorce", "High-Asset Divorce", "Child Custody", "Child Support", "Property Division", "Spousal Support", "Prenuptial Agreements", "Domestic Violence"];
const ESTATE = ["Will and Trust", "Power of Attorney"];
const QUICK = ["About Us", "Blog", "Testimonials", "Resources", "Contact", "Schedule a Consultation"];

export default function Footer() {
  return (
    <footer id="contact" className="bg-cream">
      {/* Office cards */}
      <div className="max-w-page mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {OFFICES.map((o) => (
            <article key={o.city} className="group bg-offwhite border border-gold/20 p-6 hover:border-gold transition-colors">
              <div className="aspect-[4/3] bg-gradient-to-br from-ink to-ink-soft relative overflow-hidden mb-5 flex items-center justify-center">
                <MapPin className="w-10 h-10 stroke-gold" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(196,158,120,0.2),transparent_60%)]" />
              </div>
              <h3 className="font-display uppercase tracking-wide2 text-[15px] text-ink">{o.city}</h3>
              <address className="mt-3 not-italic font-serif text-[15px] text-ink/70 leading-relaxed">
                {o.lines.map((l) => <div key={l}>{l}</div>)}
              </address>
            </article>
          ))}
        </div>
      </div>

      {/* Dark footer area */}
      <div className="bg-ink text-cream/80">
        <div className="max-w-page mx-auto px-5 sm:px-8 py-16 lg:py-20 grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2 lg:col-span-2">
            <span className="font-serif text-3xl text-cream">Ellis<span className="text-gold">.</span></span>
            <p className="font-display uppercase tracking-wide2 text-[11px] text-gold mt-2">Family Law, P.L.L.C.</p>
            <p className="body text-cream/60 mt-6 max-w-sm">
              Compassionate, board-certified family law representation across the Triangle and North Carolina.
            </p>
            <a href="tel:9196269148" className="inline-flex items-center gap-2 mt-6 text-cream hover:text-gold transition-colors">
              <PhoneIcon className="w-4 h-4 stroke-current text-gold" />
              <span className="font-display tracking-wide2">919-626-9148</span>
            </a>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-wide2 text-sm text-cream mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {QUICK.map((q) => (
                <li key={q}><a href="#" className="font-display uppercase tracking-wide2 text-[11px] hover:text-gold transition-colors">{q}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-wide2 text-sm text-cream mb-5">Family Law</h4>
            <ul className="space-y-3">
              {FAMILY_LAW.map((q) => (
                <li key={q}><a href="#" className="font-display uppercase tracking-wide2 text-[11px] hover:text-gold transition-colors">{q}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-wide2 text-sm text-cream mb-5">Estate Planning</h4>
            <ul className="space-y-3">
              {ESTATE.map((q) => (
                <li key={q}><a href="#" className="font-display uppercase tracking-wide2 text-[11px] hover:text-gold transition-colors">{q}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="max-w-page mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-display uppercase tracking-wide2 text-cream/50">
            <p>© Ellis Family Law, P.L.L.C.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
