"use client";

import { useState } from "react";
import type { CSSProperties, ComponentType, SVGProps } from "react";
import Reveal from "./Reveal";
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
  GridIcon,
  ArrowIcon,
} from "./Icons";

type Project = {
  name: string;
  description: string;
  image: string;
  hue: number;
  href?: string;
  linkLabel?: string;
  video?: string;
};

type Category = {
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
   counts and filters update automatically.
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
        href: "https://pizza-psi-eight.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234743.png",
        hue: 14,
      },
      {
        name: "Chin Food",
        description: "Chinese restaurant site with menu, ordering and delivery flow.",
        href: "https://chinfood.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234906.png",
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
        href: "https://mindora-ashy.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234803.png",
        hue: 212,
      },
      {
        name: "Fitness Center",
        description: "A second fitness experience with bookings and member journeys.",
        href: "https://fitnessecenter.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323854/Screenshot_2026-12-03_234932.png",
        hue: 224,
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
        href: "https://real-estate-kappa-gules-83.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234830.png",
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
        href: "https://mobilehub-nine.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323855/Screenshot_2026-12-03_234959.png",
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
        href: "https://personify-seven.vercel.app/",
        image:
          "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234716.png",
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
        href: "https://edu-front-end-xi.vercel.app/",
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765044833/adrn23zymybkpv1ayb2s.png",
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
        href: "https://tune-in-frontend.vercel.app/",
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765089485/Screenshot_2025-12-07_113612_qoy8ot.png",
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
        href: "https://complete-quick-gpt.vercel.app/",
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/v1772795753/Screenshot_2026-03-06_161242_d4viu4.png",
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
        href: "https://uber-frontend-navy.vercel.app/",
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765101678/Screenshot_2025-12-07_145908_ljclvd.png",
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
        href: "https://github.com/AhsanHafeez-dev/HealthHarbour/releases/tag/trial",
        linkLabel: "View release",
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/c_crop,w_1080,h_608,ar_16:9/v1765124077/title_w4xblq.jpg",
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
        image:
          "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765125510/Screenshot_2025-12-07_213619_ckyldp.png",
        video:
          "https://res.cloudinary.com/dpsqzixmj/video/upload/v1765157153/Screen_Recording_2025-12-08_062159_un2lwa.mp4",
        linkLabel: "Watch preview",
        hue: 344,
      },
    ],
  },
  {
    // TODO: swap the dummy image/href below for the real voice agent project.
    id: "voice-agents",
    label: "Voice Agents",
    blurb: "AI voice agents that answer calls and handle conversations.",
    hue: 204,
    icon: MicIcon,
    projects: [
      {
        name: "Voice Agent",
        description: "AI voice agent for inbound calls, questions and scheduling.",
        href: "https://example.com",
        linkLabel: "View demo",
        image: "/voice-agent-placeholder.svg",
        hue: 204,
      },
    ],
  },
  {
    // TODO: swap the dummy image/href below for the real automation project.
    id: "ai-automation",
    label: "AI Automation",
    blurb: "AI-powered workflows that take the repetitive work off your plate.",
    hue: 268,
    icon: SparkIcon,
    projects: [
      {
        name: "AI Automation",
        description: "Smart workflows that connect tools and remove manual tasks.",
        href: "https://example.com",
        linkLabel: "View demo",
        image: "/ai-automation-placeholder.svg",
        hue: 268,
      },
    ],
  },
];

export default function Work() {
  const [active, setActive] = useState("all");
  const selected = categories.find((category) => category.id === active);
  const visible = selected
    ? selected.projects
    : categories.flatMap((category) => category.projects);
  const total = categories.reduce((sum, category) => sum + category.projects.length, 0);

  return (
    <section className="section work" id="work">
      <div className="section-inner">
        <Reveal className="section-head">
          <p className="kicker">Selected work</p>
          <h2 className="h2">Pick a category. See the proof.</h2>
          <p className="lede">
            Real sites for real businesses. Choose an industry to see everything we&apos;ve built in it.
          </p>
        </Reveal>

        <div className="cat-grid" role="group" aria-label="Portfolio categories">
          <button
            type="button"
            className={`cat-card${active === "all" ? " active" : ""}`}
            aria-pressed={active === "all"}
            onClick={() => setActive("all")}
          >
            <span className="cat-icon"><GridIcon /></span>
            <b>All work</b>
            <small>{total} projects</small>
          </button>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                type="button"
                className={`cat-card${active === category.id ? " active" : ""}`}
                style={{ "--hue": category.hue } as CSSProperties}
                aria-pressed={active === category.id}
                onClick={() => setActive(category.id)}
              >
                <span className="cat-icon"><Icon /></span>
                <b>{category.label}</b>
                <small>
                  {category.projects.length} {category.projects.length === 1 ? "project" : "projects"}
                </small>
              </button>
            );
          })}
        </div>

        <div className="cat-panel">
          <div className="cat-panel-head">
            <div>
              <p className="kicker">Projects</p>
              <h3 className="cat-panel-title">{selected ? selected.label : "All projects"}</h3>
              <p className="cat-panel-blurb">
                {selected ? selected.blurb : "Everything we've designed, built and shipped."}
              </p>
            </div>
            <span className="cat-count">
              {visible.length} {visible.length === 1 ? "project" : "projects"}
            </span>
          </div>

          <div className="work-grid">
            {visible.map((project) => {
              const external = project.href?.startsWith("http");
              const thumb = (
                <div className="work-thumb" style={{ "--hue": project.hue } as CSSProperties} aria-hidden="true">
                  {project.video ? (
                    <video
                      className="work-video"
                      src={project.video}
                      poster={project.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="none"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image} alt="" loading="lazy" />
                  )}
                  <span className="work-thumb-tag">{selected ? selected.label : project.name}</span>
                </div>
              );
              const meta = (
                <div className="work-meta">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                  <span className="work-link">
                    {project.linkLabel ?? "View site"} <ArrowIcon />
                  </span>
                </div>
              );

              return project.href ? (
                <a
                  key={project.name}
                  className="work-card"
                  href={project.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={`View ${project.name}${external ? " (opens in a new tab)" : ""}`}
                >
                  {thumb}
                  {meta}
                </a>
              ) : (
                <div key={project.name} className="work-card">
                  {thumb}
                  {meta}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
