import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Features from "@/components/Features";
import Approach from "@/components/Approach";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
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
        <Process />
        <Pricing />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
