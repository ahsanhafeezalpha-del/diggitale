import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Features from "@/components/Features";
import Protection from "@/components/Protection";
import Metrics from "@/components/Metrics";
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
        <Protection />
        <Metrics />
        <Pricing />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
