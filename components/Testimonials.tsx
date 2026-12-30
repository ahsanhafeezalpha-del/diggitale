import Reveal from "./Reveal";
import type { CSSProperties } from "react";

type Testimonial = {
  quote: string;
  name: string;
  company: string;
  location: string;
  service: string;
  slug?: string; // matching /services/[slug] page, if any
  hue: number;
};

/* Add only real quotes that the client has approved for publishing. */
const testimonials: Testimonial[] = [
  {
    quote:
      "They rebuilt our ordering portal from scratch and cut checkout drop-offs within the first month. Mobile speed is night-and-day better, and handoff documentation made updates effortless for our team.",
    name: "Hannah Kowalski",
    company: "Northstar Hardware Supply",
    location: "Minneapolis, MN",
    service: "Web development",
    slug: "web-development",
    hue: 18,
  },
  {
    quote:
      "Our field technicians used to lose work in dead zones. The Android app they shipped syncs offline, loads job sheets in under a second, and pushed our Play Store rating from 3.4 to 4.8.",
    name: "Devon Brooks",
    company: "ClearLine HVAC Services",
    location: "Phoenix, AZ",
    service: "Android development",
    slug: "mobile-app-development",
    hue: 212,
  },
  {
    quote:
      "Replacing legacy spreadsheets with a native Windows and macOS inventory tool saved our warehouse staff roughly nine hours a week. Zero drama during rollout, and every edge case we flagged was handled.",
    name: "Rachelle Alvarez",
    company: "Mesa Packaging Co.",
    location: "Denver, CO",
    service: "Desktop development",
    hue: 266,
  },
  {
    quote:
      "Within five months of technical cleanup and local landing pages, organic quote requests doubled. We stopped relying solely on referrals without sacrificing lead quality.",
    name: "Trevor Gallagher",
    company: "Harborview Dental Studio",
    location: "Portland, ME",
    service: "SEO",
    slug: "seo",
    hue: 158,
  },
  {
    quote:
      "They turned our product launches into repeatable short-form series instead of one-off posts. Saves and shares climbed steadily, and comment threads now answer half of our pre-sale questions.",
    name: "Nadia Benali",
    company: "Kestrel Roasters",
    location: "Austin, TX",
    service: "Social media",
    slug: "social-media",
    hue: 330,
  },
  {
    quote:
      "Rebuilding our Search and Meta funnels around tighter audience splits dropped cost-per-qualified-lead by 31% in sixty days. Weekly reporting actually explains what changed and why.",
    name: "Greg Sato",
    company: "Pacific Crest Solar",
    location: "Sacramento, CA",
    service: "Paid ads",
    slug: "meta-google-ads",
    hue: 42,
  },
];

const initials = (name: string) =>
  name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

/* Without a slug, shows every quote; with one, only that service's quotes. */
export default function Testimonials({ slug }: { slug?: string }) {
  const items = slug ? testimonials.filter((item) => item.slug === slug) : testimonials;
  if (items.length === 0) return null;

  return (
    <section className="section testimonials" id="testimonials">
      <div className="section-inner">
        <Reveal className="section-head testimonials-head">
          <p className="kicker">Client voices</p>
          <h2 className="h2">Good work speaks for itself.</h2>
          <p className="lede">
            What it&apos;s like to build with a team that cares about the details as much as you do.
          </p>
        </Reveal>

        <div className="quote-grid">
          {items.map((item, index) => (
            <Reveal key={item.name} delay={(index % 3) * 90}>
              <figure className="quote-card">
                <p className="kicker">{item.service}</p>
                <blockquote className="quote-text">“{item.quote}”</blockquote>
                <figcaption className="quote-author">
                  <span
                    className="quote-avatar"
                    style={{ "--hue": item.hue } as CSSProperties}
                    aria-hidden="true"
                  >
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="quote-name">{item.name}</span>
                    <span className="quote-role">{item.company}, {item.location}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
