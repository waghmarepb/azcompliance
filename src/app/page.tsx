import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { PlansPreview } from "@/components/sections/plans-preview";
import { AboutPreview } from "@/components/sections/about-preview";
import { ServicesPreview } from "@/components/sections/services-preview";
import { Process } from "@/components/sections/process";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Stats } from "@/components/sections/stats";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PlansPreview />
        <AboutPreview />
        <ServicesPreview />
        <Process />
        <WhyChooseUs />
        <Stats />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
