import Reveal from "./Reveal";
import {
  CheckIcon,
  ArrowIcon,
  CodeIcon,
  MobileIcon,
  PenIcon,
  SearchIcon,
  PulseIcon,
  SparkIcon,
} from "./Icons";
import type { ComponentType, SVGProps } from "react";

type Service = {
  id: string;
  title: string;
  body: string;
  deliverables: string[];
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const services: Service[] = [
  {
    id: "web-development",
    title: "Web development",
    body: "Fast, responsive websites and web apps built to load quickly, read clearly and turn visitors into customers.",
    deliverables: [
      "Marketing sites & landing pages",
      "Web apps, dashboards & portals",
      "E-commerce stores with checkout",
      "Performance & accessibility tuning",
    ],
    icon: CodeIcon,
  },
  {
    id: "mobile-app-development",
    title: "Mobile app development",
    body: "Native-feeling iOS and Android experiences, from storefronts with carts and admin panels to full product apps.",
    deliverables: [
      "Cross-platform iOS & Android apps",
      "Booking, ordering & member flows",
      "Admin panels & content tools",
      "Release & store submission support",
    ],
    icon: MobileIcon,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX design",
    body: "Interfaces that feel obvious. Research, wireframes and design systems that make every screen work harder.",
    deliverables: [
      "User flows, wireframes & prototypes",
      "Brand-aligned visual design",
      "Scalable design systems & components",
      "Usability review & polish",
    ],
    icon: PenIcon,
  },
  {
    id: "seo-social-media",
    title: "SEO & social media",
    body: "Search visibility and social content that bring the right people in — and keep them coming back.",
    deliverables: [
      "Technical & on-page SEO",
      "Keyword & content strategy",
      "Social content & publishing plans",
      "Analytics, rankings & reporting",
    ],
    icon: SearchIcon,
  },
  {
    id: "meta-google-ads",
    title: "Meta & Google Ads",
    body: "Paid campaigns that reach the right audience, track what matters and improve with every iteration.",
    deliverables: [
      "Campaign & account structure",
      "Creative and audience testing",
      "Conversion tracking & attribution",
      "Ongoing optimization & reporting",
    ],
    icon: PulseIcon,
  },
  {
    id: "voice-ai-automation",
    title: "Voice Agents & AI Automation",
    body: "AI voice agents and smart workflows that answer conversations and take the repetitive work off your plate.",
    deliverables: [
      "Inbound & outbound voice agents",
      "Automated workflows & integrations",
      "Lead capture, routing & scheduling",
      "Human handoff & monitoring",
    ],
    icon: SparkIcon,
  },
];

export default function ServicesDetail() {
  return (
    <section className="section services-detail" id="services-list">
      <div className="section-inner">
        <Reveal className="section-head">
          <p className="kicker">What we do</p>
          <h2 className="h2">Everything you need. One accountable team.</h2>
          <p className="lede">
            Strategy, design, engineering and growth under one roof — so nothing gets lost between
            disciplines.
          </p>
        </Reveal>

        <div className="feature-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(index % 2) * 80}>
                <article className="f-card" id={service.id}>
                  <span className="f-num">0{index + 1}</span>
                  <div className="f-icon"><Icon /></div>
                  <h3 className="f-title">{service.title}</h3>
                  <p className="f-body">{service.body}</p>
                  <ul className="check-list s-detail-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="f-link" href="/projects">
                    See it in action <ArrowIcon />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
