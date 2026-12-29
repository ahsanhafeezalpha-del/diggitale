"use client";

import Reveal from "./Reveal";
import { categories, totalProjects } from "@/lib/portfolio";
import type { CSSProperties } from "react";

const allProjects = categories.flatMap((category) => category.projects);
const liveLinks = allProjects.filter(
  (project) => project.href && !project.href.startsWith("https://example.com")
).length;
const previews = allProjects.filter((project) => project.video).length;

const kpis = [
  {
    value: String(totalProjects),
    suffix: "",
    label: "Projects shipped",
    sub: "Live sites, apps & demos",
  },
  {
    value: String(categories.length),
    suffix: "",
    label: "Industries covered",
    sub: "From food tech to AI",
  },
  {
    value: String(liveLinks),
    suffix: "",
    label: "Verifiable live links",
    sub: "Sites, apps & releases",
  },
  {
    value: "5",
    suffix: "+",
    label: "Core services",
    sub: "Design, code & growth",
  },
];

const topCategories = [...categories]
  .sort((a, b) => b.projects.length - a.projects.length)
  .slice(0, 6);
const maxCount = Math.max(...topCategories.map((category) => category.projects.length));

export default function Results() {
  return (
    <section className="section results" id="results">
      <div className="section-inner">
        <Reveal className="section-head results-head">
          <p className="kicker">By the numbers</p>
          <h2 className="h2">Proof you can actually measure.</h2>
          <p className="lede">
            A clear view of what we&apos;ve shipped, where we work, and the growth we design for.
          </p>
        </Reveal>

        <div className="kpi-grid">
          {kpis.map((kpi, index) => (
            <Reveal key={kpi.label} delay={index * 70}>
              <div className="kpi-card">
                <span className="kpi-value">
                  {kpi.value}
                  {kpi.suffix && <em>{kpi.suffix}</em>}
                </span>
                <span className="kpi-label">{kpi.label}</span>
                <span className="kpi-sub">{kpi.sub}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="chart-grid">
          <Reveal>
            <div className="chart-card">
              <div className="chart-top">
                <div>
                  <h3 className="chart-title">Growth trajectory</h3>
                  <p className="chart-sub">Reach and conversions, indexed over six months</p>
                </div>
                <span className="chart-pill">6-month view</span>
              </div>

              <div className="chart-legend" aria-hidden="true">
                <span><i style={{ background: "#4A78B0" }} /> Organic reach</span>
                <span><i style={{ background: "#0F1B31" }} /> Conversions</span>
              </div>

              <svg
                className="chart-svg"
                viewBox="0 0 640 262"
                role="img"
                aria-label="Illustrative six-month growth chart showing indexed organic reach rising from 12 to 90 and conversions from 6 to 52"
              >
                <defs>
                  <linearGradient id="growth-fill" x1="0" y1="50" x2="0" y2="220" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4A78B0" stopOpacity=".28" />
                    <stop offset="1" stopColor="#4A78B0" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[
                  { y: 40, label: "100" },
                  { y: 85, label: "75" },
                  { y: 130, label: "50" },
                  { y: 175, label: "25" },
                  { y: 220, label: "0" },
                ].map((tick) => (
                  <g key={tick.y}>
                    <line
                      x1="44"
                      y1={tick.y}
                      x2="610"
                      y2={tick.y}
                      stroke="#7891B4"
                      strokeOpacity=".2"
                      strokeWidth="1"
                      strokeDasharray={tick.y === 220 ? undefined : "3 5"}
                    />
                    <text
                      x="30"
                      y={tick.y + 4}
                      textAnchor="end"
                      fill="#64718B"
                      fontSize="11"
                      fontFamily="Inter, Arial, sans-serif"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, index) => (
                  <text
                    key={month}
                    x={44 + index * 112}
                    y="248"
                    textAnchor="middle"
                    fill="#64718B"
                    fontSize="11"
                    fontFamily="Inter, Arial, sans-serif"
                  >
                    {month}
                  </text>
                ))}

                <path
                  d="M44 196 C90 190 112 182 156 178 S224 162 268 152 S336 134 380 122 S448 100 492 90 S560 72 604 62 L604 220 L44 220 Z"
                  fill="url(#growth-fill)"
                />
                <path
                  d="M44 196 C90 190 112 182 156 178 S224 162 268 152 S336 134 380 122 S448 100 492 90 S560 72 604 62"
                  fill="none"
                  stroke="#4A78B0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M44 208 C90 205 112 201 156 198 S224 188 268 180 S336 170 380 162 S448 146 492 134 S560 118 604 104"
                  fill="none"
                  stroke="#0F1B31"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />

                {[
                  { x: 44, y: 196, fill: "#4A78B0" },
                  { x: 156, y: 178, fill: "#4A78B0" },
                  { x: 268, y: 152, fill: "#4A78B0" },
                  { x: 380, y: 122, fill: "#4A78B0" },
                  { x: 492, y: 90, fill: "#4A78B0" },
                  { x: 604, y: 62, fill: "#4A78B0" },
                  { x: 604, y: 104, fill: "#0F1B31" },
                ].map((dot, index) => (
                  <circle
                    key={index}
                    cx={dot.x}
                    cy={dot.y}
                    r={index === 5 || index === 6 ? 5 : 3.4}
                    fill={dot.fill}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              <p className="chart-foot">
                Illustrative growth model showing the shape of a typical SEO + paid campaign —
                replace with verified client analytics before publishing.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="chart-card">
              <div className="chart-top">
                <div>
                  <h3 className="chart-title">Work by industry</h3>
                  <p className="chart-sub">Projects shipped across our top categories</p>
                </div>
                <span className="chart-pill">Live data</span>
              </div>

              <div className="bars">
                {topCategories.map((category) => (
                  <div className="bar-row" key={category.id}>
                    <span className="bar-label" title={category.label}>{category.label}</span>
                    <span className="bar-track">
                      <span
                        className="bar-fill"
                        style={
                          {
                            "--hue": category.hue,
                            width: `${(category.projects.length / maxCount) * 100}%`,
                          } as CSSProperties
                        }
                      />
                    </span>
                    <span className="bar-count">{category.projects.length}</span>
                  </div>
                ))}
              </div>

              <p className="chart-foot">
                Plus {previews} playable game preview. Pulled directly from our project catalogue —
                updates automatically as new work is added. <a className="inline-link" href="/projects">Browse all work</a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
