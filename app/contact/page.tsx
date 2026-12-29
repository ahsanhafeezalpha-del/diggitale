import type { Metadata } from "next";
import PageNav from "@/components/PageNav";
import PageHero from "@/components/PageHero";
import ContactPanel from "@/components/ContactPanel";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbData from "@/components/BreadcrumbData";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Get in touch with diggitale about web and mobile development, UI/UX design, SEO, social media, ads, voice agents or AI automation. Email Info@digggitale.com.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact us | diggitale",
    description:
      "Tell us what you're building. One team for design, code and growth — start with a short brief.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbData name="Contact us" path="/contact" />
      <PageNav current="contact" />
      <main id="main">
        <PageHero
          compact
          kicker="Contact us"
          title="Let's talk about what's next."
          lede="Tell us what you're building and where you want to go. We'll reply by email with a clear plan for design, build and growth."
        />
        <ContactPanel />
      </main>
      <SiteFooter />
    </>
  );
}
