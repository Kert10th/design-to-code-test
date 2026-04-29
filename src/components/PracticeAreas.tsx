import { ArrowRight, Scales, Briefcase, Users, DollarSign, Home, Heart, Ring, FileText, Shield } from "./Icons";

const AREAS = [
  { Icon: Scales,     title: "Divorce & Separation",    body: "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage." },
  { Icon: Briefcase,  title: "High-Asset Divorce",      body: "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests." },
  { Icon: Users,      title: "Child Custody",           body: "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most." },
  { Icon: DollarSign, title: "Child Support",           body: "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision." },
  { Icon: Home,       title: "Property Division",       body: "Strategic counsel for dividing assets and debts in a way that safeguards your financial future." },
  { Icon: Heart,      title: "Spousal Support",         body: "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability." },
  { Icon: Ring,       title: "Prenuptial Agreements",   body: "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind." },
  { Icon: FileText,   title: "Estate Planning",         body: "Personalized estate planning services to help you protect your wishes, your assets, and the people you love." },
  { Icon: Shield,     title: "Domestic Violence",       body: "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait." },
];

export default function PracticeAreas() {
  return (
    <section id="practice" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="max-w-page mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="eyebrow mb-5">Ellis Family Practice Areas</p>
          <h2 className="heading-lg text-ink">
            Legal Guidance For <span className="italic text-gold">Every</span> Step Forward
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {AREAS.map(({ Icon, title, body }) => (
            <article
              key={title}
              className="group relative bg-ink text-cream p-7 lg:p-8 flex flex-col gap-4 transition-all duration-300 hover:bg-ink-soft hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-12 h-[2px] bg-gold transition-all duration-300 group-hover:w-20" />
              <Icon className="w-9 h-9 stroke-gold mt-2" />
              <h3 className="font-display uppercase tracking-wide2 text-[15px] mt-2">{title}</h3>
              <p className="font-serif text-[16px] text-cream/75 leading-relaxed flex-1">{body}</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-display uppercase tracking-wide2 text-[11px] text-gold hover:text-cream transition-colors mt-2"
              >
                Learn More <ArrowRight className="w-3 h-3 stroke-current" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
