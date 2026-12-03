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
  GridIcon,
  ArrowIcon,
} from "./Icons";

type Project = {
  name: string;
  description: string;
  href: string;
  image: string;
  hue: number;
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
              {visible.length} live {visible.length === 1 ? "site" : "sites"}
            </span>
          </div>

          <div className="work-grid">
            {visible.map((project) => (
              <a
                key={project.name}
                className="work-card"
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={`View ${project.name} project${project.href.startsWith("http") ? " (opens in a new tab)" : ""}`}
              >
                <div className="work-thumb" style={{ "--hue": project.hue } as CSSProperties} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt="" loading="lazy" />
                  <span className="work-thumb-tag">{selected ? selected.label : project.name}</span>
                </div>
                <div className="work-meta">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                  <span className="work-link">View site <ArrowIcon /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
