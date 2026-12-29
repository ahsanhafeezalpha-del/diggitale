import Reveal from "./Reveal";
import { CodeIcon, MobileIcon, PenIcon, SearchIcon, ArrowIcon } from "./Icons";
import type { ComponentType, SVGProps } from "react";

type Service = {
  title: string;
  body: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const services: Service[] = [
  {
    title: "Web development",
    body: "Fast, responsive websites and web apps built to load quickly, read clearly and turn visitors into customers.",
    icon: CodeIcon,
  },
  {
    title: "Mobile app development",
    body: "Native-feeling iOS and Android experiences, from storefronts with carts and admin panels to full product apps.",
    icon: MobileIcon,
  },
  {
    title: "UI/UX design",
    body: "Interfaces that feel obvious. Research, wireframes and design systems that make every screen work harder.",
    icon: PenIcon,
  },
  {
    title: "SEO, social, Meta & Google Ads",
    body: "Search visibility, social content and paid campaigns that bring the right people in — and keep them coming back.",
    icon: SearchIcon,
  },
];

export default function Features() {
  return (
    <section className="section features" id="services">
      <div className="section-inner">
        <Reveal className="section-head">
          <p className="kicker">What we do</p>
          <h2 className="h2">Five disciplines. One standard.</h2>
          <p className="lede">
            From first strategy sketch to production deploy and beyond, we deliver measurable work
            across every layer of your digital presence.
          </p>
        </Reveal>

        <div className="feature-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 90}>
                <article className="f-card">
                  <span className="f-num">0{index + 1}</span>
                  <div className="f-icon"><Icon /></div>
                  <h3 className="f-title">{service.title}</h3>
                  <p className="f-body">{service.body}</p>
                  <a className="f-link" href="/projects">
                    See it in action <ArrowIcon />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="featured-actions">
          <a className="btn btn-ghost" href="/services">
            Explore all services <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
