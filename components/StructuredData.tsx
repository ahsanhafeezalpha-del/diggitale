import {
  SITE_ALTERNATE_NAMES,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const services = [
  {
    name: "Web development",
    description:
      "Fast, responsive websites and web apps built to load quickly, read clearly and turn visitors into customers.",
  },
  {
    name: "Mobile app development",
    description:
      "Native-feeling iOS and Android experiences, from storefronts with carts and admin panels to full product apps.",
  },
  {
    name: "UI/UX design",
    description:
      "Research, wireframes and design systems that make every screen work harder.",
  },
  {
    name: "SEO & social media",
    description:
      "Search visibility and social content that bring the right people in and keep them coming back.",
  },
  {
    name: "Meta & Google Ads",
    description:
      "Paid campaigns built to reach the right audience and generate measurable growth.",
  },
  {
    name: "Voice agents & AI automation",
    description:
      "AI voice agents and smart workflows that handle conversations and remove repetitive manual tasks.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: SITE_URL,
      email: SITE_EMAIL,
      description: SITE_DESCRIPTION,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: SITE_URL,
      email: SITE_EMAIL,
      description: SITE_DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: services.map((service) => service.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "diggitale digital services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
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
            text: "Our portfolio spans 15 projects across 14 industries, including restaurant sites, fitness platforms, real estate listings, e-commerce stores, an LMS (EduMarket), a video streaming platform (tunein), an AI chatbot (QuickGPT), a ride-booking platform, a healthcare app (HealthHarbour) and a desktop game.",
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

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
