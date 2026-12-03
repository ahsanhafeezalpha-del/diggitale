"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { CheckIcon, ArrowIcon } from "./Icons";

type Plan = {
  name: string;
  tagline: string;
  price: string | { monthly: string; annual: string };
  period: string;
  cta: string;
  featured: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Free",
    tagline: "For small teams finding their footing.",
    price: "$0",
    period: "/ forever",
    cta: "Get free plan",
    featured: false,
    features: [
      "1 workspace, up to 10 assets",
      "Basic threat alerts",
      "Community support",
      "7-day signal history",
    ],
  },
  {
    name: "Growth",
    tagline: "For teams scaling faster than their threat model.",
    price: { monthly: "$29", annual: "$23" },
    period: "/ seat / month",
    cta: "Start free trial",
    featured: true,
    features: [
      "Unlimited assets and identities",
      "Adaptive AI detection",
      "Cloud posture monitoring",
      "24/7 sentinel response",
      "SSO and audit history",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For organisations with no room for compromise.",
    price: "Custom",
    period: "",
    cta: "Talk to sales",
    featured: false,
    features: [
      "Dedicated sentinel team",
      "Custom SLA and response playbooks",
      "On-prem and private cloud options",
      "Advanced compliance reporting",
      "Named customer success manager",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="section pricing" id="pricing">
      <div className="section-inner">
        <Reveal className="section-head pricing-head">
          <p className="kicker">Simple pricing</p>
          <h2 className="h2">Start free. Grow into protection.</h2>
          <p className="lede">
            No hidden modules, no surprise add-ons. Every plan includes the sentinel engine.
          </p>
          <div className="toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={annual ? "" : "active"}
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={annual ? "active" : ""}
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
            >
              Annual <span>Save 20%</span>
            </button>
          </div>
        </Reveal>

        <div className="price-grid">
          {plans.map((plan, index) => {
            const price =
              typeof plan.price === "string"
                ? plan.price
                : annual
                  ? plan.price.annual
                  : plan.price.monthly;
            const period =
              plan.name === "Growth" && annual
                ? "/ seat / month · billed yearly"
                : plan.period;
            return (
              <Reveal key={plan.name} delay={index * 90}>
                <article className={`price-card${plan.featured ? " featured" : ""}`}>
                  {plan.featured && <span className="price-badge">Most popular</span>}
                  <h3 className="price-name">{plan.name}</h3>
                  <p className="price-tagline">{plan.tagline}</p>
                  <p className="price-value">
                    {price} <span>{period}</span>
                  </p>
                  <ul className="price-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className={`btn${plan.featured ? "" : " btn-ghost"}`}
                    href="#final"
                  >
                    {plan.cta} <ArrowIcon />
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
