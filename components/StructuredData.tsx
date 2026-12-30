import { categories, totalProjects } from "@/lib/portfolio";
import { services as catalog } from "@/lib/services";
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: SITE_URL,
      email: SITE_EMAIL,
      description: SITE_DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: catalog.map((service) => service.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "diggitale digital services",
        itemListElement: catalog.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.metaDescription,
            url: `${SITE_URL}/services/${service.slug}`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What services does diggitale offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "diggitale offers web development, mobile app development, UI/UX design, SEO, social media, Meta and Google Ads campaigns, voice agents and AI automation — from strategy and design through build and growth.",
          },
        },
        {
          "@type": "Question",
          name: "What kind of projects has diggitale built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Our portfolio spans ${totalProjects} projects across ${categories.length} industries, including restaurant sites, fitness platforms, real estate listings, e-commerce stores, an LMS (EduMarket), a video streaming platform (tunein), an AI chatbot (QuickGPT), a ride-booking platform, a healthcare app (HealthHarbour) and a desktop game.`,
          },
        },
        {
          "@type": "Question",
          name: "How does diggitale work with clients?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every project follows four steps: Discover (learn the business, audience and goal), Design (wireframes, UI and a scalable design system), Build (clean code, fast load times and a real launch) and Grow (SEO, social and paid campaigns).",
          },
        },
        {
          "@type": "Question",
          name: "How can I start a project with diggitale?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Email ${SITE_EMAIL} with what you're building and what you want to achieve, and the team will get back to you with a plan.`,
          },
        },
      ],
    },
  ],
};

/* Home-page graph: ProfessionalService + FAQPage. The Organization and WebSite
   nodes are rendered site-wide by OrganizationData in app/layout.tsx. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
