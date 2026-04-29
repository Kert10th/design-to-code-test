import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import PracticeAreas from "@/components/PracticeAreas";
import Certified from "@/components/Certified";
import Partners from "@/components/Partners";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Newsletter />
      <PracticeAreas />
      <Certified />
      <Partners />
      <Process />
      <Testimonials />
      <Footer />
    </main>
  );
}
