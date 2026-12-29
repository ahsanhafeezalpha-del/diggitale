import PageNav from "@/components/PageNav";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Results from "@/components/Results";
import Approach from "@/components/Approach";
import Standards from "@/components/Standards";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";
import StructuredData from "@/components/StructuredData";

/* Pure static SSR: pre-rendered to HTML at build time, served from cache. */
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        href="/hero-poster.webp"
        as="image"
        fetchPriority="high"
      />
      <StructuredData />
      <a className="skip-link" href="#main">Skip to content</a>
      <PageNav current="home" />
      <Hero showHeader={false} />
      <main id="main">
        <TrustBar />
        <Results />
        <Approach />
        <Standards />
        <Process />
        <Testimonials />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
