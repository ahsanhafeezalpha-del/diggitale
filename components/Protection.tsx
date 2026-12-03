import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import { BrandMark, ShieldIcon, CheckIcon, ArrowIcon } from "./Icons";

const checks = [
  "Behavioural baselines for every workload and identity",
  "Live correlation across cloud, network and endpoint signals",
  "Explainable decisions your team can audit and trust",
  "Automated containment with a human in the loop",
];

export default function Protection() {
  return (
    <section className="section platform" id="platform">
      <div className="section-inner platform-grid">
        <Reveal className="platform-visual">
          <div className="visual" aria-hidden="true">
            <span className="orb-ring ring-a" />
            <span className="orb-ring ring-b" />
            <span className="orb-ring ring-c" />
            <span className="orb-core"><BrandMark /></span>
            <span className="orb-shield"><ShieldIcon /></span>
            <span className="orb-pill pill-a" />
            <span className="orb-pill pill-b" />
            <div className="signal">
              {Array.from({ length: 16 }, (_, i) => (
                <i key={i} style={{ height: `${18 + ((i * 37) % 68)}%` } as CSSProperties} />
              ))}
            </div>
            <span className="visual-caption">Sentinel engine · live</span>
          </div>
        </Reveal>

        <Reveal className="platform-copy" delay={120}>
          <p className="kicker">The sentinel engine</p>
          <h2 className="h2">One intelligence layer. Every corner of your stack.</h2>
          <p className="lede">
            ConSentinel watches the whole sphere at once. It understands what normal looks like for
            your business, so the moment something drifts, you know — with context, not noise.
          </p>
          <ul className="check-list">
            {checks.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost" href="#pricing">
            Explore the platform <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
