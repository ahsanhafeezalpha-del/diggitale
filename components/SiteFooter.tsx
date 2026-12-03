import { BrandMark } from "./Icons";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Metrics", href: "#metrics" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#features" },
      { label: "Careers", href: "#features" },
      { label: "Contact", href: "#final" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#top" },
      { label: "Terms", href: "#top" },
      { label: "Security", href: "#platform" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#top" aria-label="ConSentinel home">
            <BrandMark />
            <span>ConSentinel</span>
          </a>
          <p>Smarter security starts here. One intelligent layer between your infrastructure and everything trying to get in.</p>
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
        <span>© {new Date().getFullYear()} ConSentinel. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
