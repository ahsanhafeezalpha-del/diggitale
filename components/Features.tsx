import Reveal from "./Reveal";
import { SparkIcon, CloudIcon, LockIcon, PulseIcon, ArrowIcon } from "./Icons";
import type { ComponentType, SVGProps } from "react";

type Feature = {
  title: string;
  body: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const features: Feature[] = [
  {
    title: "Adaptive AI detection",
    body: "Models learn the shape of your environment, then flag the anomalies that rule-based tools miss — before they become incidents.",
    icon: SparkIcon,
  },
  {
    title: "Cloud infrastructure protection",
    body: "Continuous visibility across every workload, container and identity, with posture checks that keep pace with your deploys.",
    icon: CloudIcon,
  },
  {
    title: "Zero-trust by default",
    body: "Every request verified, every session bounded. Least-privilege access that stays invisible to the people it protects.",
    icon: LockIcon,
  },
  {
    title: "Always-on response",
    body: "A sentinel that never sleeps. Signals are correlated, prioritised and routed to the right human in seconds, not hours.",
    icon: PulseIcon,
  },
];

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="section-inner">
        <Reveal className="section-head">
          <p className="kicker">The platform</p>
          <h2 className="h2">Built for the threats you can&apos;t see yet.</h2>
          <p className="lede">
            One calm, intelligent layer between your infrastructure and everything trying to get in.
            Designed to make enterprise-grade protection feel effortless.
          </p>
        </Reveal>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 90}>
                <article className="f-card">
                  <span className="f-num">0{index + 1}</span>
                  <div className="f-icon"><Icon /></div>
                  <h3 className="f-title">{feature.title}</h3>
                  <p className="f-body">{feature.body}</p>
                  <a className="f-link" href="#platform">
                    Learn more <ArrowIcon />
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
