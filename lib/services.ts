import type { ComponentType, SVGProps } from "react";
import {
  CodeIcon,
  MobileIcon,
  PenIcon,
  SearchIcon,
  SparkIcon,
  PulseIcon,
  MicIcon,
  CloudIcon,
} from "@/components/Icons";

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  summary: string;
  heroTitle: string;
  heroLede: string;
  metaDescription: string;
  badges: string[];
  deliverables: string[];
  capabilities: { title: string; body: string }[];
  relatedCategories: string[];
  faqs: { question: string; answer: string }[];
};

/* Single source of truth for /services and every /services/[slug] page.
   Adding a service here automatically creates its dedicated route,
   metadata, structured data, sitemap entry and footer link. */
export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    navTitle: "Web development",
    icon: CodeIcon,
    summary:
      "Fast, responsive websites and web apps built to load quickly, read clearly and turn visitors into customers.",
    heroTitle: "Websites and web apps built to perform.",
    heroLede:
      "From a focused landing page to a full product platform, we build clean, responsive web experiences that load fast, work on every screen and make the next step obvious.",
    metaDescription:
      "diggitale builds fast, responsive websites, web apps, dashboards and e-commerce stores with clean code, strong Core Web Vitals and accessible design.",
    badges: ["Responsive by default", "Fast load times", "Accessible markup"],
    deliverables: [
      "Marketing sites & landing pages",
      "Web apps, dashboards & portals",
      "E-commerce stores with checkout",
      "Content & admin panels",
      "Performance & accessibility tuning",
      "Launch, hosting handoff & support",
    ],
    capabilities: [
      {
        title: "Built around the user's next step",
        body: "Every page has a job. We map the journey first, then build layouts and navigation that remove friction instead of adding decoration.",
      },
      {
        title: "Speed as a feature",
        body: "Semantic HTML, compressed assets, lazy-loaded media and minimal client JavaScript keep first paint and Largest Contentful Paint low on mobile.",
      },
      {
        title: "Maintainable after launch",
        body: "Clear component structure and reusable UI patterns mean your team can update content and extend features without rebuilding from scratch.",
      },
    ],
    relatedCategories: ["food", "real-estate", "ecommerce", "education", "streaming"],
    faqs: [
      {
        question: "What kinds of websites does diggitale build?",
        answer:
          "We build marketing sites, landing pages, e-commerce stores, learning platforms, booking flows, streaming interfaces and internal dashboards — anything from a single focused page to a multi-role web application.",
      },
      {
        question: "Will the site work well on mobile?",
        answer:
          "Yes. Every build is designed mobile-first and checked across phone, tablet and desktop viewports, with touch-friendly controls and lightweight assets for slower connections.",
      },
      {
        question: "Can you improve an existing website?",
        answer:
          "We can audits and improve an existing site's speed, accessibility, structure and conversion paths, or rebuild specific sections without disrupting what already works.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile app development",
    navTitle: "Mobile apps",
    icon: MobileIcon,
    summary:
      "Native-feeling iOS and Android experiences, from storefronts with carts and admin panels to full product apps.",
    heroTitle: "Mobile products people actually keep using.",
    heroLede:
      "We design and build cross-platform apps that feel at home on iOS and Android — with clear flows, reliable state and the admin tools needed to run the service behind them.",
    metaDescription:
      "diggitale develops cross-platform iOS and Android mobile apps: storefronts, booking apps, healthcare tools, member platforms and companion admin panels.",
    badges: ["iOS & Android", "Cross-platform", "Admin tooling"],
    deliverables: [
      "Cross-platform iOS & Android apps",
      "Booking, ordering & member flows",
      "Cart, checkout & account journeys",
      "Admin panels & content tools",
      "API & backend integration",
      "Release & store submission support",
    ],
    capabilities: [
      {
        title: "One product, both platforms",
        body: "Shared design systems and component logic keep iOS and Android consistent while respecting each platform's navigation and input conventions.",
      },
      {
        title: "The full journey, not just the screen",
        body: "We connect customer flows to the tools your team uses behind the scenes — orders, appointments, records and content — so the service works end to end.",
      },
      {
        title: "Ready for release",
        body: "Build configuration, app icons, store metadata and trial releases are handled as part of delivery, with clear handoff notes for future updates.",
      },
    ],
    relatedCategories: ["fitness", "healthcare", "ecommerce", "mobility"],
    faqs: [
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. We use cross-platform development so both platforms ship from one well-structured codebase, with platform-specific polish where it matters.",
      },
      {
        question: "Can you build the backend or admin panel too?",
        answer:
          "Yes. We can deliver the companion admin tools, content management and API integrations so your team can manage the app without developer involvement for everyday tasks.",
      },
      {
        question: "Can we see a working build before launch?",
        answer:
          "We share testable builds throughout development and, where available, a public release or live demo you can try before final submission.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX design",
    navTitle: "UI/UX design",
    icon: PenIcon,
    summary:
      "Interfaces that feel obvious. Research, wireframes and design systems that make every screen work harder.",
    heroTitle: "Interfaces that make the right action obvious.",
    heroLede:
      "Good design removes decisions. We turn complex requirements into clear user flows, intuitive screens and reusable component systems your team can build on with confidence.",
    metaDescription:
      "diggitale provides UI/UX design: user flows, wireframes, interactive prototypes, visual design, scalable design systems and usability reviews.",
    badges: ["User flows", "Prototypes", "Design systems"],
    deliverables: [
      "User flows, wireframes & prototypes",
      "Brand-aligned visual design",
      "Scalable design systems & components",
      "Responsive layouts for every breakpoint",
      "Usability review & polish",
      "Developer-ready handoff",
    ],
    capabilities: [
      {
        title: "Clarity before pixels",
        body: "We structure the journey and information hierarchy first, so the interface is built around real tasks rather than assumptions about how people will behave.",
      },
      {
        title: "Consistency at scale",
        body: "Typed scales, spacing rules and reusable components keep typography, color and interaction patterns consistent as the product grows.",
      },
      {
        title: "Designed for real constraints",
        body: "Accessibility, contrast, touch targets and loading states are considered in the design itself — not patched on after development.",
      },
    ],
    relatedCategories: ["portfolio", "food", "real-estate", "fitness", "ai"],
    faqs: [
      {
        question: "What do I receive at the end of a design phase?",
        answer:
          "You get the user flows, wireframes or clickable prototype, final screen designs, and the component and token specifications needed to implement them accurately.",
      },
      {
        question: "Can you design for an existing brand?",
        answer:
          "Yes. We work within your existing visual identity and extend it into a coherent digital system, or refine the brand's digital language where it needs more structure.",
      },
      {
        question: "Do you handle development as well?",
        answer:
          "Yes. Design and engineering sit in the same team, so prototypes turn into production code without a translation gap between agencies.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    navTitle: "SEO",
    icon: SearchIcon,
    summary:
      "Technical foundations, on-page structure and content strategy that make your business easier to find in search.",
    heroTitle: "Search visibility built on solid foundations.",
    heroLede:
      "Ranking starts with a site search engines can understand and people can actually use. We fix the technical basics, structure your pages around real intent and build content that earns trust.",
    metaDescription:
      "diggitale offers technical SEO, on-page optimization, keyword and content strategy, structured data and analytics reporting to grow organic visibility.",
    badges: ["Technical SEO", "On-page structure", "Analytics"],
    deliverables: [
      "Technical & on-page SEO audits",
      "Keyword & search intent mapping",
      "Page structure, titles & metadata",
      "Structured data & indexable routes",
      "Content strategy & briefs",
      "Search Console & analytics reporting",
    ],
    capabilities: [
      {
        title: "Make every important page indexable",
        body: "Clean URLs, canonical tags, sitemaps, internal links and structured data give search engines a clear map of what you offer and which page to rank for it.",
      },
      {
        title: "Speed and crawlability",
        body: "Server-side or static rendering, compressed assets and lean JavaScript make pages fast to load and easy to crawl — especially on mobile.",
      },
      {
        title: "Content with a purpose",
        body: "We map commercial and informational keywords to dedicated pages so each URL has a clear topic, useful content and a natural path to get in touch.",
      },
    ],
    relatedCategories: ["food", "real-estate", "ecommerce", "education", "fitness"],
    faqs: [
      {
        question: "Do you create separate pages for each service or location?",
        answer:
          "Yes. Dedicated, indexable pages with distinct titles, descriptions and substantive content give Google clear URLs to rank for specific commercial queries instead of competing on one homepage.",
      },
      {
        question: "Do you provide keyword research?",
        answer:
          "Yes. We map the terms your buyers actually search for and match them to page intent, then track impressions, clicks and rankings over time.",
      },
      {
        question: "How do you measure SEO progress?",
        answer:
          "Through verifiable Search Console and analytics data: indexed pages, organic clicks, impressions, query positions and on-site engagement.",
      },
    ],
  },
  {
    slug: "social-media",
    title: "Social media",
    navTitle: "Social media",
    icon: SparkIcon,
    summary:
      "Consistent social content and publishing plans that keep your brand visible and give people a reason to come back.",
    heroTitle: "Social presence that stays consistent.",
    heroLede:
      "A profile that posts once and goes quiet does little for trust. We build practical content themes, clear visual patterns and a publishing rhythm that fits your team and your audience.",
    metaDescription:
      "diggitale builds social media strategies, content calendars, branded post templates, short-form creative and monthly reporting for growing businesses.",
    badges: ["Content strategy", "Publishing plans", "Brand consistency"],
    deliverables: [
      "Channel & audience strategy",
      "Content pillars & publishing calendar",
      "Branded post & story templates",
      "Short-form copy & creative direction",
      "Community & response guidelines",
      "Monthly performance review",
    ],
    capabilities: [
      {
        title: "A rhythm you can sustain",
        body: "We define a realistic cadence and reusable formats so your channels stay active without constantly starting from a blank page.",
      },
      {
        title: "Content tied to the business",
        body: "Posts are planned around real services, proof and questions customers ask — not filler — so social traffic lands on pages that can convert.",
      },
      {
        title: "Consistent across channels",
        body: "Shared visual rules and tone of voice keep your brand recognizable whether someone finds you on Instagram, Facebook, LinkedIn or TikTok.",
      },
    ],
    relatedCategories: ["food", "fitness", "portfolio", "ecommerce"],
    faqs: [
      {
        question: "Which platforms should we focus on?",
        answer:
          "We choose based on where your customers actually spend time and what your team can maintain well, rather than spreading effort thinly across every network.",
      },
      {
        question: "Do you write and design the posts?",
        answer:
          "Yes. We can supply copy, visual direction and ready-to-publish templates, and align each post with the relevant page on your website.",
      },
      {
        question: "How does social connect to the rest of our marketing?",
        answer:
          "Content themes are coordinated with SEO topics and paid campaigns, so organic social reinforces the same message and drives traffic to verifiable proof.",
      },
    ],
  },
  {
    slug: "meta-google-ads",
    title: "Meta & Google Ads",
    navTitle: "Meta & Google Ads",
    icon: PulseIcon,
    summary:
      "Paid campaigns that reach the right audience, track what matters and improve with every iteration.",
    heroTitle: "Paid campaigns built for measurable action.",
    heroLede:
      "Spend works harder when the account structure, tracking and landing pages are built together. We set up and manage Meta and Google campaigns around clear actions you can verify.",
    metaDescription:
      "diggitale manages Meta and Google Ads campaigns: account structure, audience and creative testing, conversion tracking, landing pages and ongoing optimization.",
    badges: ["Campaign structure", "Conversion tracking", "Ongoing optimization"],
    deliverables: [
      "Campaign & account structure",
      "Keyword, audience & intent targeting",
      "Ad creative and copy testing",
      "Conversion tracking & attribution",
      "Landing page alignment",
      "Ongoing optimization & reporting",
    ],
    capabilities: [
      {
        title: "Reach people with intent",
        body: "Search campaigns capture demand as it happens, while Meta campaigns build awareness and retarget interested visitors — each with its own measurement.",
      },
      {
        title: "Track the action that matters",
        body: "We configure conversion events and UTM tagging before scaling spend, so reports reflect real enquiries, orders or bookings rather than guesses.",
      },
      {
        title: "Iterate on evidence",
        body: "Audience, creative and landing page tests are reviewed on a regular cadence, with budget shifted toward what the data shows is working.",
      },
    ],
    relatedCategories: ["ecommerce", "food", "fitness", "real-estate"],
    faqs: [
      {
        question: "Do you manage both Google and Meta accounts?",
        answer:
          "Yes. We structure and optimize both platforms together, keeping messaging consistent while using each channel for what it does best.",
      },
      {
        question: "Will we be able to see where the budget goes?",
        answer:
          "Yes. Conversion tracking, campaign structure and reporting are set up so spend, clicks and resulting actions are visible in your own accounts.",
      },
      {
        question: "Do campaigns need dedicated landing pages?",
        answer:
          "Where it improves relevance, yes. We can build fast, focused landing pages that match the ad promise and make the desired action straightforward.",
      },
    ],
  },
  {
    slug: "voice-agents",
    title: "Voice Agents",
    navTitle: "Voice Agents",
    icon: MicIcon,
    summary:
      "AI voice agents that answer calls, handle common questions and route people to the right place.",
    heroTitle: "Voice agents that pick up every conversation.",
    heroLede:
      "Missed calls are missed enquiries. We design and deploy AI voice agents that answer naturally, handle routine questions, capture details and hand off to your team when a human is needed.",
    metaDescription:
      "diggitale builds AI voice agents for inbound and outbound calls: question handling, lead capture, appointment routing and human handoff.",
    badges: ["Inbound & outbound", "Lead capture", "Human handoff"],
    deliverables: [
      "Inbound & outbound voice agents",
      "Conversation & script design",
      "Lead capture, routing & scheduling",
      "Knowledge base & FAQ integration",
      "Human handoff & escalation rules",
      "Call logging & monitoring",
    ],
    capabilities: [
      {
        title: "Natural, on-brand conversations",
        body: "We shape the agent's tone, prompts and fallback answers so it sounds like your business and knows when to stop and involve a person.",
      },
      {
        title: "Connected to your workflow",
        body: "Captured details can be routed into your existing tools — schedules, spreadsheets or CRM — instead of sitting in an isolated transcript.",
      },
      {
        title: "Clear boundaries",
        body: "Escalation rules and call summaries make it easy to review outcomes, catch edge cases and improve the script over time.",
      },
    ],
    relatedCategories: ["voice-agents", "healthcare", "fitness"],
    faqs: [
      {
        question: "What can a voice agent handle?",
        answer:
          "Commonly answering frequently asked questions, capturing caller details, booking or routing appointments, providing business hours and directions, and qualifying enquiries before handoff.",
      },
      {
        question: "What happens when a caller needs a person?",
        answer:
          "We configure escalation rules so the agent transfers the call or logs a prioritized summary for your team rather than guessing or looping.",
      },
      {
        question: "Can the agent use our own business information?",
        answer:
          "Yes. We build a scoped knowledge base from your approved content so answers stay accurate and consistent with what you publish elsewhere.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    navTitle: "AI Automation",
    icon: CloudIcon,
    summary:
      "AI-powered workflows that connect your tools and take the repetitive manual work off your plate.",
    heroTitle: "Workflow automation that gives time back.",
    heroLede:
      "When the same data gets copied between tools every day, errors creep in and hours disappear. We connect your systems with reliable AI-assisted workflows that run consistently in the background.",
    metaDescription:
      "diggitale designs AI automation and workflow integrations: lead routing, data syncing, document processing, notifications and reporting.",
    badges: ["Workflow design", "Tool integrations", "Monitoring"],
    deliverables: [
      "Workflow mapping & audit",
      "AI-assisted document & data processing",
      "Tool integrations & webhooks",
      "Lead routing & follow-up triggers",
      "Automated reporting & notifications",
      "Error handling & monitoring",
    ],
    capabilities: [
      {
        title: "Automate the repetitive, keep the judgment",
        body: "We identify high-volume, rules-based tasks first, then add AI only where language or unstructured data genuinely needs it.",
      },
      {
        title: "Connected end to end",
        body: "Forms, inboxes, calendars, spreadsheets and CRMs are linked so information enters once and flows where it needs to go.",
      },
      {
        title: "Observable and safe",
        body: "Every workflow includes validation, failure alerts and a clear manual fallback so automation never silently drops a lead or record.",
      },
    ],
    relatedCategories: ["ai-automation", "voice-agents", "ai"],
    faqs: [
      {
        question: "Which processes are best suited to automation?",
        answer:
          "Repetitive tasks with clear inputs and outputs: lead capture and routing, appointment reminders, data entry between tools, document summarization and recurring reports.",
      },
      {
        question: "Do we need to replace the software we already use?",
        answer:
          "Usually not. We work with your existing tools through their APIs or webhooks and only introduce new components where a gap exists.",
      },
      {
        question: "How do you handle errors or unexpected inputs?",
        answer:
          "Workflows include validation, logging and alerts, plus a defined human review step for cases that fall outside the agreed rules.",
      },
    ],
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
