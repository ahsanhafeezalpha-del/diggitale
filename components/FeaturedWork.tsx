import Reveal from "./Reveal";
import { ArrowIcon } from "./Icons";
import { categories, totalProjects } from "@/lib/portfolio";
import type { CSSProperties } from "react";

const featuredNames = ["Mobile Hub", "EduMarket", "tunein"];

const allProjects = categories.flatMap((category) =>
  category.projects.map((project) => ({ ...project, category: category.label }))
);
const featured = featuredNames
  .map((name) => allProjects.find((project) => project.name === name))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

export default function FeaturedWork() {
  return (
    <section className="section featured" id="featured">
      <div className="section-inner">
        <Reveal className="section-head featured-head">
          <p className="kicker">Selected work</p>
          <h2 className="h2">A look at what we&apos;ve built.</h2>
          <p className="lede">
            {totalProjects} projects across {categories.length} industries — from storefronts and
            streaming to learning platforms and mobile apps.
          </p>
        </Reveal>

        <div className="work-grid">
          {featured.map((project, index) => (
            <Reveal key={project.name} delay={index * 90}>
              <a
                className="work-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} project (opens in a new tab)`}
              >
                <div className="work-thumb" style={{ "--hue": project.hue } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={`${project.name} website preview`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="work-thumb-tag">{project.category}</span>
                </div>
                <div className="work-meta">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                  <span className="work-link">View site <ArrowIcon /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="featured-actions">
          <a className="btn" href="/projects">
            View all {totalProjects} projects <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
