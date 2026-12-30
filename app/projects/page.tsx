import type { Metadata } from "next";
import PageNav from "@/components/PageNav";
import PageHero from "@/components/PageHero";
import Work from "@/components/Work";
import Results from "@/components/Results";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbData from "@/components/BreadcrumbData";
import { categories, totalProjects } from "@/lib/portfolio";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Projects",
  description:
    `Browse ${totalProjects} diggitale projects across ${categories.length} industries: restaurants, fitness, beauty, real estate, e-commerce, education, streaming, AI, mobility, healthcare and gaming.`,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | diggitale",
    description:
      `${totalProjects} projects across ${categories.length} industries. Pick a category and see what we've designed, built and shipped.`,
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbData name="Projects" path="/projects" />
      <PageNav current="projects" />
      <main id="main">
        <PageHero
          kicker="Selected work"
          title="Pick a category. See the proof."
          lede="Real sites, apps and products for real businesses. Choose an industry to see everything we've built in it."
          badges={[
            `${totalProjects} projects`,
            `${categories.length} industries`,
            "Live links & previews",
          ]}
        />
        <Work showHeader={false} />
        <Results />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
