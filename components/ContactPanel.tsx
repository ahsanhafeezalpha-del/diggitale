"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowIcon, CheckIcon } from "./Icons";
import Reveal from "./Reveal";
import { SITE_EMAIL } from "@/lib/site";

const services = [
  "Web development",
  "Mobile app development",
  "UI/UX design",
  "SEO & social media",
  "Meta & Google Ads",
  "Voice Agents & AI Automation",
  "Not sure yet",
];

const timelines = [
  "As soon as possible",
  "Within 1–2 months",
  "3+ months",
  "Just exploring",
];

export default function ContactPanel() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0]);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Project enquiry from ${name.trim() || "a new client"}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Interested in: ${service}`,
      `Timeline: ${timeline}`,
      "",
      "Project details:",
      message.trim(),
    ].join("\n");
    setSubmitted(true);
    window.location.href = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section contact-section" id="contact-form">
      <div className="section-inner contact-grid">
        <Reveal>
          <div className="contact-panel">
            <p className="kicker">Send a brief</p>
            <h2 className="h2 contact-title">Tell us what you&apos;re building.</h2>
            <p className="lede contact-lede">
              Complete the form to open a ready-to-send email, or write to{" "}
              <a className="inline-link" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
            </p>

            <form className="cform" onSubmit={onSubmit}>
              <div className="cform-row">
                <label className="cfield">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label className="cfield">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
              </div>

              <div className="cform-row">
                <label className="cfield">
                  <span>What do you need?</span>
                  <select
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                  >
                    {services.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="cfield">
                  <span>Timeline</span>
                  <select
                    name="timeline"
                    value={timeline}
                    onChange={(event) => setTimeline(event.target.value)}
                  >
                    {timelines.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="cfield">
                <span>Project details</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="A little about your business, your goal, and what success looks like..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>

              <button className="btn" type="submit">
                Open email draft <ArrowIcon />
              </button>
              {submitted && (
                <p className="cform-note" role="status">
                  Your email app should open with the message ready to send. If it doesn&apos;t,
                  email <a className="inline-link" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> directly.
                </p>
              )}
            </form>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="contact-side">
            <div className="contact-direct">
              <p className="kicker">Or write directly</p>
              <a className="contact-email" href={`mailto:${SITE_EMAIL}`}>
                {SITE_EMAIL} <ArrowIcon />
              </a>
              <p className="contact-copy">
                One team for strategy, design, development and growth. Tell us the goal and
                we&apos;ll tell you the clearest way to get there.
              </p>
            </div>

            <ol className="contact-steps">
              {[
                { title: "Send your brief", body: "Share what you're building and what success looks like." },
                { title: "We reply by email", body: "You'll hear back with questions, ideas and a clear plan." },
                { title: "Design, build, grow", body: "We ship the work and stay with you after launch." },
              ].map((step, index) => (
                <li key={step.title}>
                  <span className="contact-step-num">0{index + 1}</span>
                  <span>
                    <b>{step.title}</b>
                    <small>{step.body}</small>
                  </span>
                  <CheckIcon />
                </li>
              ))}
            </ol>

            <div className="contact-links">
              <a href="/services">Explore services <ArrowIcon /></a>
              <a href="/projects">See our projects <ArrowIcon /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
