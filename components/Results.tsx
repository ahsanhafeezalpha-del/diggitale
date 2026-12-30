import Reveal from "./Reveal";
import { categories, totalProjects } from "@/lib/portfolio";
import type { CSSProperties } from "react";

const allProjects = categories.flatMap((category) => category.projects);
const liveLinks = allProjects.filter((project) => project.href).length;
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
          <p className="lede">A clear view of what we&apos;ve shipped and where we work.</p>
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
                  <h3 className="chart-title">How growth can build</h3>
                  <p className="chart-sub">Example six-month SEO and ads campaign, indexed</p>
                </div>
                <span className="chart-pill">Example</span>
              </div>

              <div className="chart-legend" aria-hidden="true">
                <span><i style={{ background: "#356094" }} /> Organic reach</span>
                <span><i style={{ background: "#0F1B31" }} /> Conversions</span>
              </div>

              <svg
                className="chart-svg"
                viewBox="0 0 640 262"
                role="img"
                aria-label="Example chart: indexed organic reach rising from 12 to 88 and conversions from 6 to 52 over six months"
              >
                {[0, 25, 50, 75, 100].map((value) => (
                  <g key={value}>
                    <line x1="44" x2="610" y1={220 - value * 1.8} y2={220 - value * 1.8} stroke="#7891B4" strokeOpacity=".2" />
                    <text x="30" y={224 - value * 1.8} textAnchor="end" fill="#64718B" fontSize="11">{value}</text>
                  </g>
                ))}
                {["Month 1", "2", "3", "4", "5", "6"].map((month, index) => (
                  <text key={month} x={60 + index * 108} y="248" textAnchor="middle" fill="#64718B" fontSize="11">{month}</text>
                ))}
                {[
                  { color: "#356094", values: [12, 22, 37, 54, 72, 88] },
                  { color: "#0F1B31", values: [6, 12, 21, 30, 41, 52] },
                ].map((series) => (
                  <g key={series.color}>
                    <polyline
                      points={series.values.map((v, i) => `${60 + i * 108},${220 - v * 1.8}`).join(" ")}
                      fill="none"
                      stroke={series.color}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {series.values.map((v, i) => (
                      <circle key={i} cx={60 + i * 108} cy={220 - v * 1.8} r="3.6" fill={series.color} stroke="#fff" strokeWidth="2" />
                    ))}
                  </g>
                ))}
              </svg>

              <p className="chart-foot">
                Illustrative example, not client data. Results vary by market, budget and starting point.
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
