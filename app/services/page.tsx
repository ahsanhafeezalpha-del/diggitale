import type { Metadata } from "next";
import PageNav from "@/components/PageNav";
import PageHero from "@/components/PageHero";
import ServicesDetail from "@/components/ServicesDetail";
import Approach from "@/components/Approach";
import Process from "@/components/Process";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbData from "@/components/BreadcrumbData";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore diggitale's services: web and mobile app development, UI/UX design, SEO, social media, Meta & Google Ads, voice agents and AI automation.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | diggitale",
    description:
      "Web and mobile app development, UI/UX design, SEO, social media, ads, voice agents and AI automation — one accountable team.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbData name="Services" path="/services" />
      <PageNav current="services" />
      <main id="main">
        <PageHero
          kicker="Services"
          title="Everything you need to build, launch and grow."
          lede="From first strategy sketch to production deploy and beyond, one team covers design, engineering and growth — with no hand-offs between agencies."
          badges={[
            "Web & mobile development",
            "UI/UX design",
            "SEO & social",
            "Meta & Google Ads",
            "Voice Agents & AI Automation",
          ]}
        />
        <ServicesDetail />
        <Approach />
        <Process />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
