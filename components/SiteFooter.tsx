import { BrandMark } from "./Icons";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Web development", href: "#services" },
      { label: "Mobile apps", href: "#services" },
      { label: "UI/UX design", href: "#services" },
      { label: "SEO & social media", href: "#services" },
      { label: "Meta & Google Ads", href: "#services" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Food & Hospitality", href: "#work" },
      { label: "Fitness", href: "#work" },
      { label: "Real Estate", href: "#work" },
      { label: "E-commerce", href: "#work" },
      { label: "Portfolio", href: "#work" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Info@digggitale.com", href: "mailto:Info@digggitale.com" },
      { label: "Sale@digggitale.com", href: "mailto:Sale@digggitale.com" },
      { label: "+92 307 2793796", href: "tel:+923072793796" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#top" aria-label="diggitale home">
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
