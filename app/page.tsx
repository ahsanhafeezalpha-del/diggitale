import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Features from "@/components/Features";
import Approach from "@/components/Approach";
import Work from "@/components/Work";
import Results from "@/components/Results";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Hero />
      <main id="main">
        <TrustBar />
        <Features />
        <Approach />
        <Work />
        <Results />
        <Process />
        <Testimonials />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
