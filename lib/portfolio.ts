import type { ComponentType, SVGProps } from "react";
import {
  FoodIcon,
  PulseIcon,
  BuildingIcon,
  BagIcon,
  UserIcon,
  BookIcon,
  VideoIcon,
  ChatIcon,
  CarIcon,
  HeartIcon,
  GameIcon,
  MicIcon,
  SparkIcon,
} from "@/components/Icons";

/* Cloudinary CDN optimisation: f_auto negotiates WebP/AVIF, q_auto balances
   quality and bytes. Applied at the URL level so no Next image server is needed. */
const cld = (url: string) =>
  url.replace(
    /\/upload\/([^/]*\/)?(v\d+\/)/,
    (_match, transform: string | undefined, version: string) =>
      `/upload/${transform ? `${transform.replace(/\/$/, "")},` : ""}f_auto,q_auto/${version}`
  );

export type Project = {
  name: string;
  slug?: string;
  description: string;
  challenge: string;
  approach: string;
  highlights: string[];
  image: string;
  hue: number;
  href?: string;
  linkLabel?: string;
  video?: string;
};

export type Category = {
  id: string;
  label: string;
  blurb: string;
  hue: number;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  projects: Project[];
};

/* ─────────────────────────────────────────────────────────────
   PORTFOLIO DATA
   To add more work later, drop another object into the relevant
   category's `projects` array (or create a new category). Cards,
   filters, case-study pages, counts and sitemap update automatically.
   `href` is optional — omit it for preview-only work. Add `video`
   to play a clip on the card instead of showing the still image.
   ───────────────────────────────────────────────────────────── */
export const categories: Category[] = [
  {
    id: "food",
    label: "Food & Hospitality",
    blurb: "Restaurant sites with menus, ordering and delivery flows.",
    hue: 18,
    icon: FoodIcon,
    projects: [
      {
        name: "Pizza Hub",
        description: "Menu, online ordering and a smooth checkout for a pizza kitchen.",
        challenge:
          "A local pizza kitchen needed a fast mobile site where customers could browse the full menu and order without friction.",
        approach:
          "We built a responsive restaurant site with a scannable menu, a simple basket flow and an ordering journey designed for phones first.",
        highlights: [
          "Mobile-first menu and ordering flow",
          "Clear category browsing and calls to order",
          "Fast, lightweight pages for on-the-go visitors",
        ],
        href: "https://pizza-psi-eight.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234743.png"),
        hue: 14,
      },
      {
        name: "Chin Food",
        description: "Chinese restaurant site with menu, ordering and delivery flow.",
        challenge:
          "A Chinese restaurant wanted an online presence that made its menu easy to explore and takeaway ordering straightforward.",
        approach:
          "We delivered a focused restaurant website with organised menu sections, clear delivery information and a simple ordering path.",
        highlights: [
          "Structured menu sections and dish presentation",
          "Delivery and ordering flow built for mobile",
          "Simple navigation that moves visitors to checkout quickly",
        ],
        href: "https://chinfood.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234906.png"),
        hue: 148,
      },
    ],
  },
  {
    id: "fitness",
    label: "Fitness",
    blurb: "Web experiences for gyms, members and class scheduling.",
    hue: 212,
    icon: PulseIcon,
    projects: [
      {
        name: "Mindora Fitness",
        description: "Memberships, class schedules and member progress tracking.",
        challenge:
          "A fitness studio needed a digital home for memberships, class schedules and member progress in one experience.",
        approach:
          "We designed a calm, responsive platform that explains programmes clearly and lets members move from discovery to sign-up without confusion.",
        highlights: [
          "Membership and class schedule journeys",
          "Member progress and account views",
          "Responsive layouts for studio and home use",
        ],
        href: "https://mindora-ashy.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234803.png"),
        hue: 212,
      },
      {
        name: "Fitness Center",
        description: "A second fitness experience with bookings and member journeys.",
        challenge:
          "A gym brand wanted a second web experience tailored to bookings and a clear member journey for new visitors.",
        approach:
          "We built a flexible fitness site with booking entry points, programme highlights and conversion-focused calls to action.",
        highlights: [
          "Class booking and enquiry paths",
          "Programme overviews and membership information",
          "Mobile-friendly member onboarding",
        ],
        href: "https://fitnessecenter.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323854/Screenshot_2026-12-03_234932.png"),
        hue: 224,
      },
    ],
  },
  {
    id: "beauty",
    label: "Beauty",
    blurb: "Salon and beauty sites with service menus and appointment booking.",
    hue: 330,
    icon: SparkIcon,
    projects: [
      {
        name: "Pink Palette",
        description: "Beauty boutique site with a service menu and appointment booking.",
        challenge:
          "A beauty boutique needed an appointment-led website that showed its service menu and made booking feel effortless.",
        approach:
          "We created an elegant, mobile-first boutique site with clear service categories, trust cues and a direct booking flow.",
        highlights: [
          "Service menu with clear categories",
          "Appointment booking as the primary action",
          "Warm, refined visual language for the brand",
        ],
        href: "https://pink-palette-appointment-boutique.lovable.app/book",
        image: "/pink-palette.png",
        hue: 330,
      },
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    blurb: "Property platforms built to make listings easy to explore.",
    hue: 266,
    icon: BuildingIcon,
    projects: [
      {
        name: "Real Estate Agency",
        description: "Property listings, smart filters and lead capture that converts.",
        challenge:
          "A property agency needed a searchable listings experience that captured buyer and seller enquiries.",
        approach:
          "We built a property platform with structured listing cards, practical filters and lead capture built into high-intent moments.",
        highlights: [
          "Property listings with smart filtering",
          "Lead capture on listing and enquiry views",
          "Responsive layout for desktop and mobile browsing",
        ],
        href: "https://real-estate-kappa-gules-83.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234830.png"),
        hue: 266,
      },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    blurb: "Online stores with carts, checkout and the back office to run them.",
    hue: 192,
    icon: BagIcon,
    projects: [
      {
        name: "Mobile Hub",
        description: "Complete mobile store with cart, checkout and an admin panel.",
        challenge:
          "A mobile phone retailer needed a complete online store, including a back office to manage products and orders.",
        approach:
          "We delivered an e-commerce storefront with cart and checkout alongside an admin panel for catalogue and order management.",
        highlights: [
          "Product catalogue, cart and checkout",
          "Admin panel for products and orders",
          "Responsive storefront optimised for mobile shoppers",
        ],
        href: "https://mobilehub-nine.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323855/Screenshot_2026-12-03_234959.png"),
        hue: 192,
      },
    ],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    blurb: "Personal brand sites for people who need to stand out.",
    hue: 322,
    icon: UserIcon,
    projects: [
      {
        name: "Personify",
        description: "A personal brand portfolio built to make a creative stand out.",
        challenge:
          "A creative wanted a personal brand site that felt distinctive and turned visitors into enquiries.",
        approach:
          "We designed a portfolio experience that foregrounds personality, work and a simple way to get in touch.",
        highlights: [
          "Personal brand storytelling and visual style",
          "Selected work presentation",
          "Clear contact path for new opportunities",
        ],
        href: "https://personify-seven.vercel.app/",
        image:
          cld("https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234716.png"),
        hue: 322,
      },
    ],
  },
  {
    id: "education",
    label: "Education",
    blurb: "Learning platforms built around courses, lessons and progress.",
    hue: 32,
    icon: BookIcon,
    projects: [
      {
        name: "EduMarket",
        description: "Learning management system with courses, lessons and progress tracking.",
        challenge:
          "An education provider needed a learning platform covering courses, lessons and learner progress.",
        approach:
          "We built an LMS interface that organises courses into clear lessons and lets learners track progress as they go.",
        highlights: [
          "Course and lesson structure",
          "Progress tracking for learners",
          "Accessible, responsive study experience",
        ],
        href: "https://edu-front-end-xi.vercel.app/",
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/v1765044833/adrn23zymybkpv1ayb2s.png"),
        hue: 32,
      },
    ],
  },
  {
    id: "streaming",
    label: "Streaming",
    blurb: "Video experiences with channels, feeds and smooth playback.",
    hue: 282,
    icon: VideoIcon,
    projects: [
      {
        name: "tunein",
        description: "Video streaming platform with channels, feeds and playback.",
        challenge:
          "A streaming product needed a video platform with channels, feeds and reliable playback.",
        approach:
          "We created a clean streaming interface that makes browsing channels and continuing playback intuitive.",
        highlights: [
          "Channel and feed browsing",
          "Video playback experience",
          "Responsive layouts for screens of every size",
        ],
        href: "https://tune-in-frontend.vercel.app/",
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/v1765089485/Screenshot_2025-12-07_113612_qoy8ot.png"),
        hue: 282,
      },
    ],
  },
  {
    id: "ai",
    label: "AI & Chatbots",
    blurb: "Conversational products with fast, natural interfaces.",
    hue: 174,
    icon: ChatIcon,
    projects: [
      {
        name: "QuickGPT",
        description: "AI chatbot with a clean conversational interface.",
        challenge:
          "The team wanted a conversational AI product with a clean interface that stayed out of the way of the answers.",
        approach:
          "We built a focused chatbot experience with a calm conversation layout, clear input affordances and readable responses.",
        highlights: [
          "Conversational UI optimised for readability",
          "Prompt input and response states",
          "Responsive chat layout for mobile and desktop",
        ],
        href: "https://complete-quick-gpt.vercel.app/",
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/v1772795753/Screenshot_2026-03-06_161242_d4viu4.png"),
        hue: 174,
      },
    ],
  },
  {
    id: "mobility",
    label: "Mobility",
    blurb: "On-demand booking flows for rides and transport.",
    hue: 42,
    icon: CarIcon,
    projects: [
      {
        name: "Ride Platform",
        description: "Uber-style ride booking with requests, drivers and trip tracking.",
        challenge:
          "A ride-hailing concept needed booking flows for riders, drivers and trip tracking.",
        approach:
          "We designed a multi-role platform covering ride requests, driver assignment and live trip status in one consistent interface.",
        highlights: [
          "Ride request and driver matching flow",
          "Trip tracking and status views",
          "Clear layouts for riders and drivers",
        ],
        href: "https://uber-frontend-navy.vercel.app/",
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/v1765101678/Screenshot_2025-12-07_145908_ljclvd.png"),
        hue: 42,
      },
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    blurb: "Mobile health products that make care easier to reach.",
    hue: 158,
    icon: HeartIcon,
    projects: [
      {
        name: "HealthHarbour",
        description: "Healthcare mobile app for appointments and patient records.",
        challenge:
          "A healthcare app needed to make appointments and patient records easier to reach on mobile.",
        approach:
          "We developed a mobile-first healthcare experience with straightforward appointment and record flows, released as a testable build.",
        highlights: [
          "Appointment and patient record flows",
          "Mobile-first interface built for clarity",
          "Trial release available to review",
        ],
        href: "https://github.com/AhsanHafeez-dev/HealthHarbour/releases/tag/trial",
        linkLabel: "View release",
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/c_crop,w_1080,h_608,ar_16:9/v1765124077/title_w4xblq.jpg"),
        hue: 158,
      },
    ],
  },
  {
    id: "gaming",
    label: "Gaming",
    blurb: "Interactive desktop experiences and games.",
    hue: 344,
    icon: GameIcon,
    projects: [
      {
        name: "Geometry Wars",
        description: "Desktop arcade game with fast-paced geometric combat.",
        challenge:
          "We wanted an interactive desktop arcade experience to demonstrate fast, real-time gameplay engineering.",
        approach:
          "We built a desktop game with responsive controls, geometric combat and a playable screen-recorded preview.",
        highlights: [
          "Real-time arcade gameplay",
          "Responsive keyboard controls",
          "Playable video preview of the build",
        ],
        image:
          cld("https://res.cloudinary.com/dpsqzixmj/image/upload/v1765125510/Screenshot_2025-12-07_213619_ckyldp.png"),
        video:
          cld("https://res.cloudinary.com/dpsqzixmj/video/upload/v1765157153/Screen_Recording_2025-12-08_062159_un2lwa.mp4"),
        linkLabel: "Watch preview",
        hue: 344,
      },
    ],
  },
  {
    // TODO: add href + linkLabel and a real image once the voice agent demo is live.
    id: "voice-agents",
    label: "Voice Agents",
    blurb: "AI voice agents that answer calls and handle conversations.",
    hue: 204,
    icon: MicIcon,
    projects: [
      {
        name: "Voice Agent",
        description: "AI voice agent for inbound calls, questions and scheduling.",
        challenge:
          "Businesses miss calls when teams are busy; the goal was an AI voice agent that answers routine questions and captures details.",
        approach:
          "We designed a voice agent flow for inbound calls covering common questions, lead capture and clear handoff rules.",
        highlights: [
          "Inbound question handling and call routing",
          "Lead capture and scheduling handoff",
          "Conversation logging and monitoring",
        ],
        image: "/voice-agent-placeholder.svg",
        hue: 204,
      },
    ],
  },
  {
    // TODO: add href + linkLabel and a real image once the automation demo is live.
    id: "ai-automation",
    label: "AI Automation",
    blurb: "AI-powered workflows that take the repetitive work off your plate.",
    hue: 268,
    icon: SparkIcon,
    projects: [
      {
        name: "AI Automation",
        description: "Smart workflows that connect tools and remove manual tasks.",
        challenge:
          "Repetitive tasks like copying data between tools and following up on leads consume hours every week.",
        approach:
          "We designed connected workflows that pass data between tools, trigger follow-ups and keep a human in the loop where needed.",
        highlights: [
          "Tool-to-tool workflow integrations",
          "Automated lead routing and follow-ups",
          "Validation, alerts and manual fallback",
        ],
        image: "/ai-automation-placeholder.svg",
        hue: 268,
      },
    ],
  },
];

export const totalProjects = categories.reduce((sum, category) => sum + category.projects.length, 0);

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const projectSlug = (project: Project) => project.slug ?? slugify(project.name);

export type CaseStudy = Project & {
  slug: string;
  category: Category;
};

export const allCaseStudies: CaseStudy[] = categories.flatMap((category) =>
  category.projects.map((project) => ({
    ...project,
    slug: projectSlug(project),
    category,
  }))
);

export const getCaseStudy = (slug: string) =>
  allCaseStudies.find((study) => study.slug === slug);
