import { BrandMark } from "./Icons";
import { allCaseStudies } from "@/lib/portfolio";
import { SITE_EMAIL } from "@/lib/site";

const featuredCaseStudies = ["pizza-hub", "mindora-fitness", "mobile-hub", "healthharbour"]
  .map((slug) => allCaseStudies.find((study) => study.slug === slug))
  .filter((study): study is (typeof allCaseStudies)[number] => Boolean(study));

const columns = [
  {
    title: "Services",
    links: [
      { label: "Web development", href: "/services/web-development" },
      { label: "Mobile apps", href: "/services/mobile-app-development" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "SEO", href: "/services/seo" },
      { label: "Social media", href: "/services/social-media" },
      { label: "Meta & Google Ads", href: "/services/meta-google-ads" },
      { label: "Voice Agents", href: "/services/voice-agents" },
      { label: "AI Automation", href: "/services/ai-automation" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "All projects", href: "/projects" },
      ...featuredCaseStudies.map((study) => ({
        label: `${study.name} case study`,
        href: `/projects/${study.slug}`,
      })),
      { label: "Results & figures", href: "/#results" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
      { label: "Start a project", href: "/contact" },
      { label: "Client voices", href: "/#testimonials" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="/" aria-label="diggitale home">
            <BrandMark />
            <span>diggitale</span>
          </a>
          <p>
            Software, design and growth for businesses that want to move faster. Websites, apps,
            SEO, social and ads — one team, end to end.
          </p>
        </div>
        {columns.map((column) => (
          <nav className="footer-col" key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} diggitale. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
