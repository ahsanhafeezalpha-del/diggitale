import Reveal from "./Reveal";
import type { CSSProperties } from "react";

type Testimonial = {
  quote: string;
  initials: string;
  role: string;
  sector: string;
  hue: number;
};

/* TODO: replace these sample quotes with approved client testimonials
   (include the client's name and company once you have permission). */
const testimonials: Testimonial[] = [
  {
    quote:
      "They took a rough idea and turned it into a site that actually feels like our brand. Fast, clear and easy to work with from day one.",
    initials: "FH",
    role: "Founder",
    sector: "Food & Hospitality client",
    hue: 18,
  },
  {
    quote:
      "The app was delivered cleanly, on schedule, and the team stayed around to help us after launch. That made all the difference.",
    initials: "FW",
    role: "Operations Lead",
    sector: "Fitness & Wellness client",
    hue: 212,
  },
  {
    quote:
      "Our store finally looks as good as the products we sell. Checkout is smooth and we can update everything ourselves.",
    initials: "EC",
    role: "Owner",
    sector: "E-commerce client",
    hue: 192,
  },
];

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="m10 1.8 2.4 5 5.5.8-4 3.9.9 5.5L10 14.5l-4.8 2.5.9-5.5-4-3.9 5.5-.8z" />
    </svg>
  );
}

export default function Testimonials() {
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
          {testimonials.map((item, index) => (
            <Reveal key={item.initials} delay={index * 90}>
              <figure className="quote-card">
                <div className="quote-stars" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <StarIcon key={star} />
                  ))}
                </div>
                <blockquote className="quote-text">“{item.quote}”</blockquote>
                <figcaption className="quote-author">
                  <span
                    className="quote-avatar"
                    style={{ "--hue": item.hue } as CSSProperties}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className="quote-name">{item.role}</span>
                    <span className="quote-role">{item.sector}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="t-disclaimer">
          Sample quotes shown for preview — replace with approved client feedback before publishing.
        </p>
      </div>
    </section>
  );
}
