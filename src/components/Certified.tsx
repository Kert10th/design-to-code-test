import Image from "next/image";
import { ArrowRight } from "./Icons";

export default function Certified() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="max-w-page mx-auto px-5 sm:px-8 grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr] gap-10 lg:gap-16 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-[300px] lg:h-[300px]">
            <Image src="/images/seal-certified.png" alt="Board Certified Specialist seal" fill className="object-contain" />
          </div>
        </div>

        <div>
          <h2 className="heading-lg text-ink">
            Caring Representation Led By <span className="italic text-gold">Board-Certified</span> Specialists
          </h2>
          <div className="mt-7 space-y-5 body text-ink/80">
            <p>
              When you are facing a divorce or another family law challenge in the Triangle area, it can seem like the world is falling apart around you. At Ellis Family Law, P.L.L.C., we understand the turmoil you are going through, and we are committed to guiding you toward the best resolution possible.
            </p>
            <p>
              Our team of attorneys is led by Gray Ellis and Autumn Osbourne, both specialists with a board certification in family law from the North Carolina State Board of Legal Specialization, and includes other board-certified family law specialists as well. You can count on our depth of experience and dedication to excellence to help you through this difficult time.
            </p>
          </div>
          <a href="#" className="btn-outline mt-9">
            What Does It Mean To Be A Certified Family Law Specialist? <ArrowRight className="w-4 h-4 stroke-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
