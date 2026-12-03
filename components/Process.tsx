import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    body: "We learn the business, the audience and the goal before touching a design file.",
  },
  {
    number: "02",
    title: "Design",
    body: "Wireframes, UI and a system that looks like you and works on every screen.",
  },
  {
    number: "03",
    title: "Build",
    body: "Clean code, fast load times and a launch that actually goes live.",
  },
  {
    number: "04",
    title: "Grow",
    body: "SEO, social and paid campaigns that keep the momentum going.",
  },
];

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="section-inner">
        <Reveal className="section-head process-head">
          <p className="kicker">How it happens</p>
          <h2 className="h2">A clear path from idea to growth.</h2>
          <p className="lede">No black boxes. You know what&apos;s happening at every step.</p>
        </Reveal>
        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <div className="step-card">
                <span className="step-num">{step.number}</span>
                <span className="step-title">{step.title}</span>
                <span className="step-desc">{step.body}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
