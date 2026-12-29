import Reveal from "./Reveal";
import { CheckIcon, ArrowIcon } from "./Icons";

const points = [
  "Strategy before a single pixel is pushed",
  "Design systems that scale with the business",
  "Clean code, fast load times, real analytics",
  "A partner who stays after launch",
];

export default function Approach() {
  return (
    <section className="section approach" id="approach">
      <div className="section-inner approach-grid">
        <Reveal className="approach-visual">
          <div className="visual work-visual" aria-hidden="true">
            <div className="mock-window">
              <div className="mock-bar">
                <i /><i /><i /><span>diggitale.studio</span>
              </div>
              <div className="mock-body">
                <div className="mock-side"><i /><i /><i /></div>
                <div className="mock-main">
                  <div className="mock-hero"><span /><span /></div>
                  <div className="mock-cards"><i /><i /><i /></div>
                </div>
              </div>
            </div>
            <span className="visual-caption">Design → Build → Grow</span>
          </div>
        </Reveal>

        <Reveal className="approach-copy" delay={120}>
          <p className="kicker">How we work</p>
          <h2 className="h2">Thoughtful design. Solid build. Real growth.</h2>
          <p className="lede">
            We don&apos;t hand over a site and disappear. We learn your business, shape the experience,
            ship it properly, then help more people find it.
          </p>
          <ul className="check-list">
            {points.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost" href="/projects">
            See our work <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
