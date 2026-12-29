import Reveal from "./Reveal";
import { CheckIcon, ArrowIcon, ShieldIcon, CodeIcon, PulseIcon, GridIcon } from "./Icons";
import { categories, totalProjects } from "@/lib/portfolio";

const allProjects = categories.flatMap((category) => category.projects);
const liveLinks = allProjects.filter(
  (project) => project.href && !project.href.startsWith("https://example.com")
).length;
const previews = allProjects.filter((project) => project.video).length;

const standards = [
  {
    icon: GridIcon,
    title: "Verifiable work",
    body: `${liveLinks} live links and ${previews} playable preview — open them and judge the work yourself.`,
  },
  {
    icon: CodeIcon,
    title: "Built to hold up",
    body: "Responsive layouts, clean markup and sensible structure on every screen size.",
  },
  {
    icon: PulseIcon,
    title: "Fast from first paint",
    body: "Lightweight assets, lazy-loaded previews and performance treated as a requirement, not an afterthought.",
  },
  {
    icon: ShieldIcon,
    title: "One accountable team",
    body: "Strategy, design, development and growth stay with the same people from kickoff to after launch.",
  },
];

export default function Standards() {
  return (
    <section className="section standards" id="standards">
      <div className="section-inner">
        <Reveal className="section-head standards-head">
          <p className="kicker">Our standard</p>
          <h2 className="h2">Professional work, without the guesswork.</h2>
          <p className="lede">
            {totalProjects} shipped builds across {categories.length} industries — each one made to
            be used, checked and maintained, not just shown in a deck.
          </p>
        </Reveal>

        <div className="standards-grid">
          {standards.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 70}>
                <article className="standard-card">
                  <span className="standard-icon"><Icon /></span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="standards-bar">
          <div className="standards-bar-copy">
            <CheckIcon />
            <span>
              <b>Every number on this page is checkable.</b> Project, industry and live-link figures
              come straight from our portfolio catalogue.
            </span>
          </div>
          <div className="standards-bar-links">
            <a href="/projects">Inspect all projects <ArrowIcon /></a>
            <a href="/services">Explore services <ArrowIcon /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
