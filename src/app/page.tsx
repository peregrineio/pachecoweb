import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { AboutFirm } from "@/components/sections/about-firm";
import { PracticeAreasGrid } from "@/components/sections/practice-areas";
import { WhyUs } from "@/components/sections/why-us";
import { AttorneysStrip } from "@/components/sections/attorneys-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { Locations } from "@/components/sections/locations";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AboutFirm />
      <PracticeAreasGrid />
      <WhyUs />
      <AttorneysStrip />
      <Testimonials />
      <ConsultationForm />
      <Locations />
    </>
  );
}
