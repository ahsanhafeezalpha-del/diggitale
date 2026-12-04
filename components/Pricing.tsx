"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { CheckIcon, ArrowIcon } from "./Icons";

type Plan = {
  name: string;
  tagline: string;
  price: string | { project: string; retainer: string };
  period: string;
  cta: string;
  featured: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "A sharp, fast site for a business ready to be found.",
    price: { project: "$4999", retainer: "Let's talk" },
    period: "one-time",
    cta: "Get started",
    featured: false,
    features: [
      "Up to 5 responsive pages",
      "Clean UI/UX design",
      "Basic on-page SEO setup",
      "Contact forms that work",
      "One round of revisions",
    ],
  },
  {
    name: "Growth",
    tagline: "Build, launch and market — without juggling vendors.",
    price: { project: "$1,4999", retainer: "$4999/mo" },
    period: "project",
    cta: "Get a quote",
    featured: true,
    features: [
      "Website or mobile app",
      "Full UI/UX design system",
      "SEO & content plan",
      "Meta and Google Ads setup",
      "Monthly performance report",
    ],
  },
  {
    name: "Partner",
    tagline: "A dedicated team for brands that are scaling fast.",
    price: "Custom",
    period: "",
    cta: "Talk to us",
    featured: false,
    features: [
      "Dedicated design and dev squad",
      "Custom integrations and admin panels",
      "Ongoing ads and social management",
      "Priority support",
      "Direct line to your account lead",
    ],
  },
];

export default function Pricing() {
  const [retainer, setRetainer] = useState(false);

  return (
    <section className="section pricing" id="pricing">
      <div className="section-inner">
        <Reveal className="section-head pricing-head">
          <p className="kicker">Pricing</p>
          <h2 className="h2">Clear scopes. Honest numbers.</h2>
          <p className="lede">
            Pick a one-time build or an ongoing retainer. Not sure which fits? Email{" "}
            <a className="inline-link" href="mailto:Sale@digggitale.com">Sale@digggitale.com</a> and
            we&apos;ll work it out together.
          </p>
          <div className="toggle" role="group" aria-label="Pricing type">
            <button
              type="button"
              className={retainer ? "" : "active"}
              aria-pressed={!retainer}
              onClick={() => setRetainer(false)}
            >
              One-time project
            </button>
            <button
              type="button"
              className={retainer ? "active" : ""}
              aria-pressed={retainer}
              onClick={() => setRetainer(true)}
            >
              Monthly retainer <span>Build &amp; grow</span>
            </button>
          </div>
        </Reveal>

        <div className="price-grid">
          {plans.map((plan, index) => {
            const price =
              typeof plan.price === "string"
                ? plan.price
                : retainer
                  ? plan.price.retainer
                  : plan.price.project;
            const period =
              typeof plan.price === "string"
                ? plan.period
                : retainer
                  ? plan.name === "Growth"
                    ? "/ month"
                    : ""
                  : "/ project";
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
                    href="mailto:Sale@digggitale.com?subject=diggitale%20pricing%20enquiry"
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
