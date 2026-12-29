import { BrandMark, ArrowIcon } from "./Icons";
import { SITE_EMAIL } from "@/lib/site";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact us", href: "/contact" },
];

export default function PageNav({
  current,
}: {
  current?: "home" | "services" | "projects" | "contact";
}) {
  return (
    <div className="pnav" id="top">
      <div className="pnav-inner">
        <a className="pnav-logo" href="/" aria-label="diggitale home">
          <BrandMark />
          <span>diggitale</span>
        </a>
        <nav className="pnav-links" aria-label="Primary">
          {links.map((link) => {
            const key = link.href === "/" ? "home" : link.href.slice(1);
            const isCurrent = Boolean(current) && key === current;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isCurrent ? "active" : undefined}
                aria-current={isCurrent ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <a className="btn" href={`mailto:${SITE_EMAIL}`}>
          Email us <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
