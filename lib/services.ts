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

export type ServiceMetric = {
  value: string;
  suffix?: string;
  label: string;
  sub: string;
};

export type ServiceTable = {
  title: string;
  subtitle: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
  footnote: string;
};

export type ServiceFact = {
  label: string;
  value: string;
  detail: string;
};

export type ServiceTestimonial = {
  quote: string;
  initials: string;
  role: string;
  sector: string;
  hue: number;
};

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
  demoMetrics: ServiceMetric[];
  benchmarkTable: ServiceTable;
  facts: ServiceFact[];
  testimonials: ServiceTestimonial[];
};

/* Single source of truth for /services and every /services/[slug] page.
   Adding a service here automatically creates its dedicated route,
   metadata, structured data, sitemap entry and footer link.
   Note: demoMetrics, benchmarkTable and testimonials contain illustrative
   sample data for preview — replace with verified client figures and
   approved testimonials before publishing. */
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
          "We can audit and improve an existing site's speed, accessibility, structure and conversion paths, or rebuild specific sections without disrupting what already works.",
      },
    ],
    demoMetrics: [
      { value: "1.4", suffix: "s", label: "Target LCP (mobile)", sub: "Illustrative performance goal" },
      { value: "38", suffix: "%", label: "Conversion lift", sub: "Sample post-redesign model" },
      { value: "99.9", suffix: "%", label: "Uptime target", sub: "Static & edge hosting setup" },
      { value: "4–6", suffix: "wk", label: "Typical build cycle", sub: "Marketing site to launch" },
    ],
    benchmarkTable: {
      title: "Sample performance & delivery benchmarks",
      subtitle: "Before vs. target outcome for a typical website rebuild (demo model).",
      columns: ["Metric", "Typical baseline", "Target outcome", "How it's verified"],
      rows: [
        ["Largest Contentful Paint", "4.2 s (mobile)", "< 1.8 s", "Lighthouse & CrUX field data"],
        ["Cumulative Layout Shift", "0.24", "< 0.05", "Core Web Vitals report"],
        ["Lighthouse Performance", "58 / 100", "92+ / 100", "Production audit snapshot"],
        ["Accessibility score", "71 / 100", "95+ / 100", "Automated + keyboard checks"],
        ["Mobile bounce rate", "64%", "42–48%", "Analytics comparison (90d)"],
      ],
      footnote: "Illustrative sample benchmarks shown for preview. Actual results depend on hosting, scope and baseline traffic.",
    },
    facts: [
      { label: "Architecture", value: "SSR & Static", detail: "Pre-rendered HTML for speed and crawlability across routes." },
      { label: "Code quality", value: "TypeScript", detail: "Strongly typed, modular components ready for future iteration." },
      { label: "Accessibility", value: "WCAG AA", detail: "Semantic landmarks, keyboard focus states and contrast targets." },
      { label: "QA coverage", value: "320px–4K", detail: "Tested across phone, tablet, laptop and desktop viewports." },
    ],
    testimonials: [
      {
        quote: "Our old site felt sluggish on phones. The rebuild loads almost instantly, our menus are effortless to update, and enquiries climbed right away.",
        initials: "FH",
        role: "Founder",
        sector: "Food & Hospitality client",
        hue: 18,
      },
      {
        quote: "Clean handoff, clear weekly milestones, and zero surprises at launch. The team actually thinks about conversion, not just visuals.",
        initials: "RE",
        role: "Managing Director",
        sector: "Real Estate client",
        hue: 212,
      },
      {
        quote: "Checkout flows smoother on every device and we finally have an admin setup our staff can manage without waiting on a developer.",
        initials: "EC",
        role: "Store Owner",
        sector: "E-commerce client",
        hue: 192,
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
    demoMetrics: [
      { value: "2", suffix: "×", label: "Platform reach", sub: "One codebase, iOS & Android" },
      { value: "4.8", suffix: "★", label: "Experience target", sub: "Illustrative store rating goal" },
      { value: "99.5", suffix: "%", label: "Crash-free sessions", sub: "Production stability target" },
      { value: "8–12", suffix: "wk", label: "MVP delivery", sub: "Typical v1 build timeline" },
    ],
    benchmarkTable: {
      title: "Sample mobile release roadmap",
      subtitle: "Phased delivery snapshot for a cross-platform v1 product (demo plan).",
      columns: ["Phase", "Typical scope", "Est. duration", "Key output"],
      rows: [
        ["01. Architecture", "User flows, API spec, data model", "1–2 weeks", "Approved blueprint & backlog"],
        ["02. Design & UI Kit", "Screens, states, platform tokens", "2 weeks", "Clickable mobile prototype"],
        ["03. Core Build", "Auth, primary journeys, admin API", "4–6 weeks", "Installable TestFlight/APK build"],
        ["04. QA & Store Prep", "Device testing, icons, metadata", "1–2 weeks", "Store-ready release builds"],
        ["05. Post-launch", "Telemetry, bug triage, iteration", "Ongoing", "Monthly stability review"],
      ],
      footnote: "Illustrative schedule shown for preview. Exact duration varies with backend complexity and integrations.",
    },
    facts: [
      { label: "Delivery model", value: "Shared Core", detail: "Single maintainable codebase targeting both iOS and Android." },
      { label: "Back-office", value: "Admin Ready", detail: "Companion web panels for orders, schedules, users and content." },
      { label: "Testing", value: "Real Devices", detail: "Flows checked on both small and large mobile screens before launch." },
      { label: "Handover", value: "Full Ownership", detail: "Source repository, build scripts and store release checklist included." },
    ],
    testimonials: [
      {
        quote: "Having the customer app and our staff admin dashboard built together saved us months of coordination. Everything stayed in sync.",
        initials: "FW",
        role: "Operations Lead",
        sector: "Fitness & Wellness client",
        hue: 212,
      },
      {
        quote: "Weekly playable builds meant we could test flows on our own phones early and refine booking steps before going live.",
        initials: "HC",
        role: "Product Manager",
        sector: "Healthcare client",
        hue: 162,
      },
      {
        quote: "Smooth onboarding, fast checkout and reliable performance across Android and iOS devices from day one.",
        initials: "MB",
        role: "Co-founder",
        sector: "Mobility client",
        hue: 224,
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
    demoMetrics: [
      { value: "42", suffix: "%", label: "Fewer task clicks", sub: "Sample streamlined flow model" },
      { value: "100", suffix: "%", label: "Component reuse", sub: "Tokenized UI library approach" },
      { value: "2.4", suffix: "×", label: "Faster dev handoff", sub: "With specs & edge states" },
      { value: "2–4", suffix: "wk", label: "Design sprint", sub: "Wireframes to UI system" },
    ],
    benchmarkTable: {
      title: "Sample UX audit & redesign impact",
      subtitle: "Representative improvements from simplifying a multi-step flow (demo model).",
      columns: ["Usability area", "Before redesign", "After redesign", "User outcome"],
      rows: [
        ["Primary CTA clarity", "3 competing buttons", "1 clear primary action", "Faster first click"],
        ["Checkout / form steps", "5 screens, 19 fields", "2 screens, 9 fields", "Lower drop-off rate"],
        ["Mobile tap targets", "28–34 px links", "44+ px controls", "Fewer mis-taps on phone"],
        ["Color contrast", "3.1:1 muted text", "4.5:1+ AA ratios", "Improved legibility"],
        ["Component specs", "Ad-hoc screenshots", "Tokens + state matrix", "Consistent engineering"],
      ],
      footnote: "Illustrative demo comparison representing standard UX audit targets.",
    },
    facts: [
      { label: "Process", value: "Flow-First", detail: "User journeys and edge cases mapped before high-fidelity UI." },
      { label: "System", value: "Tokenized", detail: "Reusable typography, spacing, color and radius definitions." },
      { label: "States", value: "Complete", detail: "Empty, loading, error and success states designed up front." },
      { label: "Integration", value: "Zero Gap", detail: "Same team translates design files directly into production code." },
    ],
    testimonials: [
      {
        quote: "They took a cluttered dashboard our customers struggled with and turned it into something new users understand in minutes.",
        initials: "AI",
        role: "Founder",
        sector: "AI Product client",
        hue: 256,
      },
      {
        quote: "Having a proper component library changed how fast we launch new pages. Everything feels cohesive now.",
        initials: "PF",
        role: "Creative Lead",
        sector: "Portfolio & Brand client",
        hue: 212,
      },
      {
        quote: "Our mobile booking completion noticeably improved just by tightening copy, hierarchy and touch spacing.",
        initials: "FC",
        role: "Studio Manager",
        sector: "Fitness client",
        hue: 18,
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
    demoMetrics: [
      { value: "+145", suffix: "%", label: "Organic impressions", sub: "Sample 6-month trajectory" },
      { value: "+68", suffix: "%", label: "Non-brand clicks", sub: "Illustrative SEO model" },
      { value: "100", suffix: "%", label: "Indexable routes", sub: "Clean canonicals & sitemap" },
      { value: "3–6", suffix: "mo", label: "Momentum window", sub: "Typical compounding period" },
    ],
    benchmarkTable: {
      title: "Sample 6-month organic SEO model",
      subtitle: "Illustrative search visibility milestones from technical fixes + dedicated pages.",
      columns: ["Search metric", "Month 1 baseline", "Month 6 target", "Data source"],
      rows: [
        ["Indexed service pages", "2 pages", "12+ focused URLs", "Google Search Console"],
        ["Monthly impressions", "3,200", "7,800+", "Search Console Performance"],
        ["Organic clicks / mo", "190", "320+", "Search Console Performance"],
        ["Technical crawl errors", "14 issues", "0 critical issues", "Coverage & site audit"],
        ["Rich result eligibility", "None", "Organization, FAQ, Service", "Rich Results Test"],
      ],
      footnote: "Illustrative demo figures — organic growth depends on domain history, competition and content cadence.",
    },
    facts: [
      { label: "Structure", value: "Schema JSON-LD", detail: "Organization, Service, Breadcrumb and FAQ markup per route." },
      { label: "Rendering", value: "Static / SSR", detail: "Pre-rendered HTML ensures crawlers read content immediately." },
      { label: "Reporting", value: "Search Console", detail: "Transparent metrics tied directly to your own verified accounts." },
      { label: "Focus", value: "White-Hat", detail: "Technical quality, intent-led pages and helpful content — no shortcuts." },
    ],
    testimonials: [
      {
        quote: "Breaking our offerings into proper service pages with clean technical SEO finally started bringing in qualified organic searches.",
        initials: "ED",
        role: "Growth Lead",
        sector: "Education platform client",
        hue: 212,
      },
      {
        quote: "No vague jargon or mystery reports — just clear fixes, clean metadata and steady gains we could verify in Search Console.",
        initials: "RE",
        role: "Partner",
        sector: "Real Estate client",
        hue: 192,
      },
      {
        quote: "Local customers can actually find our menu and ordering page on Google now instead of losing clicks to directories.",
        initials: "PZ",
        role: "Owner",
        sector: "Restaurant client",
        hue: 18,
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
    demoMetrics: [
      { value: "4", suffix: "×", label: "Posting consistency", sub: "Sample planned monthly rhythm" },
      { value: "+82", suffix: "%", label: "Engagement lift", sub: "Illustrative 90-day model" },
      { value: "16", suffix: "+", label: "Monthly assets", sub: "Posts, carousels & stories" },
      { value: "100", suffix: "%", label: "On-brand visuals", sub: "Reusable template system" },
    ],
    benchmarkTable: {
      title: "Sample monthly content cadence",
      subtitle: "Example structured publishing plan for a growing brand (demo schedule).",
      columns: ["Content pillar", "Recommended format", "Monthly volume", "Primary goal"],
      rows: [
        ["Proof & case studies", "Carousel / short clip", "4 posts", "Build credibility & trust"],
        ["Educational tips", "Static graphic / reel", "6 posts", "Earn saves & shares"],
        ["Behind the scenes", "Stories & snapshots", "4 posts", "Humanize the team"],
        ["Direct offer / CTA", "Feature card + link", "2 posts", "Drive enquiries & clicks"],
        ["Review & refine", "Insights summary", "1 report", "Double down on top formats"],
      ],
      footnote: "Illustrative content matrix — cadence is tailored to your audience, channels and team bandwidth.",
    },
    facts: [
      { label: "Planning", value: "30-Day View", detail: "Full calendar approved in advance so publishing stays predictable." },
      { label: "Creative", value: "Template Kit", detail: "Brand-aligned layouts reusable across stories, feeds and carousels." },
      { label: "Alignment", value: "Omnichannel", detail: "Themes synced with website pages, SEO topics and paid ads." },
      { label: "Tracking", value: "Monthly", detail: "Clear review of reach, saves, link clicks and audience growth." },
    ],
    testimonials: [
      {
        quote: "We went from posting randomly once a month to having a sharp, consistent feed that actually drives people to our ordering page.",
        initials: "CF",
        role: "Marketing Lead",
        sector: "Hospitality client",
        hue: 148,
      },
      {
        quote: "The branded templates made everything look cohesive overnight. Followers started recognizing our posts before even reading the handle.",
        initials: "EC",
        role: "Founder",
        sector: "E-commerce client",
        hue: 192,
      },
      {
        quote: "Clear monthly plans and copy that sounds like us — no cringe trends, just useful content our members share.",
        initials: "MF",
        role: "Owner",
        sector: "Fitness client",
        hue: 212,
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
    demoMetrics: [
      { value: "3.2", suffix: "×", label: "Target ROAS model", sub: "Sample e-commerce benchmark" },
      { value: "-29", suffix: "%", label: "Cost per lead", sub: "Illustrative optimization target" },
      { value: "100", suffix: "%", label: "Event tracking", sub: "UTMs & conversion tags" },
      { value: "Weekly", suffix: "", label: "Optimization cycle", sub: "Creative & bid refinement" },
    ],
    benchmarkTable: {
      title: "Sample paid acquisition comparison",
      subtitle: "Untracked boosted posts vs. structured search + paid social (demo model).",
      columns: ["Campaign metric", "Ad-hoc campaigns", "Structured target", "Optimization lever"],
      rows: [
        ["Conversion tracking", "Clicks only", "Leads, calls & orders", "GA4 / Pixel / CAPI setup"],
        ["Click-through rate", "0.9%", "2.1–3.4%", "Matched intent & creative tests"],
        ["Cost per enquiry", "Baseline (100%)", "25–35% lower", "Negative keywords & landing UX"],
        ["Retargeting coverage", "None", "Full funnel windows", "Warm audience segmentation"],
        ["Account ownership", "Agency-locked", "100% client-owned", "Transparent billing & data"],
      ],
      footnote: "Illustrative benchmark model for preview. Paid media performance depends on budget, offer, industry and market demand.",
    },
    facts: [
      { label: "Ownership", value: "Your Accounts", detail: "Campaigns run inside your own Google & Meta ad accounts." },
      { label: "Attribution", value: "Full UTM", detail: "Every ad group maps cleanly to tracked site actions." },
      { label: "Landing UX", value: "Message Match", detail: "Fast landing pages tailored to the exact ad promise." },
      { label: "Cadence", value: "Iterative", detail: "Structured creative, copy and audience testing every week." },
    ],
    testimonials: [
      {
        quote: "Before working with diggitale we were guessing which ads drove orders. Proper tracking and sharper landing pages changed everything.",
        initials: "EC",
        role: "Owner",
        sector: "E-commerce client",
        hue: 192,
      },
      {
        quote: "Combining Google Search with simple Meta retargeting gave our gym a steady stream of trial bookings at a sensible cost.",
        initials: "FC",
        role: "Director",
        sector: "Fitness client",
        hue: 212,
      },
      {
        quote: "Transparent reporting, clear hypotheses and no wasted spend on irrelevant keywords.",
        initials: "FH",
        role: "Co-owner",
        sector: "Hospitality client",
        hue: 18,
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
    demoMetrics: [
      { value: "24/7", suffix: "", label: "Call coverage", sub: "Zero missed after-hours calls" },
      { value: "< 1.5", suffix: "s", label: "Response latency", sub: "Conversational turn target" },
      { value: "70", suffix: "%", label: "Routine resolution", sub: "Sample FAQ & booking model" },
      { value: "100", suffix: "%", label: "Call summaries", sub: "Structured logs & handoff" },
    ],
    benchmarkTable: {
      title: "Sample call-handling benchmark",
      subtitle: "Traditional voicemail vs. configured AI voice agent (demo model).",
      columns: ["Call metric", "Missed / voicemail", "With voice agent", "Operational impact"],
      rows: [
        ["After-hours enquiries", "Voicemail (low callback)", "Answered live 24/7", "Captures ready buyers"],
        ["Average answer speed", "18–40 s or missed", "< 2 seconds", "No hold frustration"],
        ["Lead qualification", "Manual callback required", "Structured fields logged", "Faster team follow-up"],
        ["Booking / FAQ routing", "Front-desk bottleneck", "Instant self-service", "Frees staff time"],
        ["Complex escalations", "Lost context", "Warm transfer + summary", "Smooth human handoff"],
      ],
      footnote: "Illustrative demo comparison. Real resolution rates depend on call volume, script scope and escalation rules.",
    },
    facts: [
      { label: "Knowledge", value: "Scoped FAQ", detail: "Grounded in your approved business info to stay accurate." },
      { label: "Safety", value: "Guardrails", detail: "Clear fallback and live transfer rules for edge cases." },
      { label: "Integrations", value: "CRM & Cal", detail: "Summaries, bookings and caller tags flow into your tools." },
      { label: "Visibility", value: "Full Logs", detail: "Searchable transcripts and outcome tags for ongoing QA." },
    ],
    testimonials: [
      {
        quote: "We used to miss calls every time the front desk got busy. Now every caller gets an immediate answer and bookings land straight in our queue.",
        initials: "HC",
        role: "Clinic Coordinator",
        sector: "Healthcare client",
        hue: 162,
      },
      {
        quote: "The handoff rules are what sold us — routine questions get answered cleanly, and anything complex reaches our team with full context.",
        initials: "FW",
        role: "General Manager",
        sector: "Fitness client",
        hue: 212,
      },
      {
        quote: "Setup was methodical and tested carefully before going live. Callers get opening hours, service details and booking help around the clock.",
        initials: "VA",
        role: "Operations Head",
        sector: "Local Services client",
        hue: 256,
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
    demoMetrics: [
      { value: "12–18", suffix: "hr", label: "Saved per week", sub: "Sample ops team benchmark" },
      { value: "-90", suffix: "%", label: "Manual copy-paste", sub: "Connected webhook pipelines" },
      { value: "< 60", suffix: "s", label: "Lead routing speed", sub: "Form to CRM & alert" },
      { value: "100", suffix: "%", label: "Monitored runs", sub: "Alerts & manual fallbacks" },
    ],
    benchmarkTable: {
      title: "Sample workflow automation savings",
      subtitle: "Manual team process vs. automated pipeline (illustrative weekly model).",
      columns: ["Process", "Manual time / wk", "Automated flow", "Reliability gain"],
      rows: [
        ["Lead intake & routing", "4–5 hours", "< 1 min auto-dispatch", "Zero missed enquiries"],
        ["CRM & sheet syncing", "3–4 hours", "Real-time webhook sync", "Eliminates typos"],
        ["Document summaries", "3–5 hours", "AI draft + review queue", "Faster team turnaround"],
        ["Weekly KPI digest", "2 hours", "Scheduled summary email", "Consistent Monday view"],
        ["Follow-up reminders", "2 hours", "Rule-based triggers", "Higher reply consistency"],
      ],
      footnote: "Illustrative demo estimate for a small operations team. Actual savings depend on volume and tool stack.",
    },
    facts: [
      { label: "Stack fit", value: "API-First", detail: "Connects CRMs, calendars, forms, inboxes and spreadsheets." },
      { label: "Control", value: "Human-in-Loop", detail: "Approval checkpoints for sensitive outputs or exceptions." },
      { label: "Resilience", value: "Alerted", detail: "Validation, retries and failure notifications built in." },
      { label: "Docs", value: "Runbook Ready", detail: "Clear flow diagrams and handoff notes for your team." },
    ],
    testimonials: [
      {
        quote: "New enquiries used to sit in an inbox until someone copied them into our sheet. Now routing, alerts and drafts happen in seconds.",
        initials: "AI",
        role: "Operations Manager",
        sector: "AI & SaaS client",
        hue: 256,
      },
      {
        quote: "They didn't try to force shiny AI where simple rules worked better. Every workflow they shipped is reliable and easy to follow.",
        initials: "RE",
        role: "Director",
        sector: "Real Estate client",
        hue: 212,
      },
      {
        quote: "Weekly reporting and follow-up triggers freed up our small team to focus on actual customers instead of spreadsheet admin.",
        initials: "EC",
        role: "Co-founder",
        sector: "E-commerce client",
        hue: 192,
      },
    ],
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
