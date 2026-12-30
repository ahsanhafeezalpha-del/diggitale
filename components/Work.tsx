"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import { GridIcon, ArrowIcon } from "./Icons";
import { categories, totalProjects, projectSlug } from "@/lib/portfolio";

export { categories, totalProjects } from "@/lib/portfolio";

export default function Work({ showHeader = true }: { showHeader?: boolean }) {
  const [active, setActive] = useState("all");
  const selected = categories.find((category) => category.id === active);
  const visible = selected
    ? selected.projects
    : categories.flatMap((category) => category.projects);

  return (
    <section className="section work" id="work">
      <div className="section-inner">
        {showHeader && (
          <Reveal className="section-head">
            <p className="kicker">Selected work</p>
            <h2 className="h2">Pick a category. See the proof.</h2>
            <p className="lede">
              Real sites for real businesses. Choose an industry to see everything we&apos;ve built in it.
            </p>
          </Reveal>
        )}

        <div className="cat-grid" role="group" aria-label="Portfolio categories">
          <button
            type="button"
            className={`cat-card${active === "all" ? " active" : ""}`}
            aria-pressed={active === "all"}
            onClick={() => setActive("all")}
          >
            <span className="cat-icon"><GridIcon /></span>
            <b>All work</b>
            <small>{totalProjects} projects</small>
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
              const slug = projectSlug(project);
              const thumb = (
                <div className="work-thumb" style={{ "--hue": project.hue } as CSSProperties}>
                  {project.video ? (
                    <video
                      className="work-video"
                      src={project.video}
                      poster={project.image}
                      aria-label={`${project.name} preview`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="none"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.image}
                      alt={`${project.name} website preview`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className="work-thumb-tag">{selected ? selected.label : project.name}</span>
                </div>
              );
              const meta = (
                <div className="work-meta">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                  <span className="work-link">
                    Read case study <ArrowIcon />
                  </span>
                </div>
              );

              return (
                <a
                  key={slug}
                  className="work-card"
                  href={`/projects/${slug}`}
                  aria-label={`Read the ${project.name} case study`}
                >
                  {thumb}
                  {meta}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
