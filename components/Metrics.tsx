import Reveal from "./Reveal";

const metrics = [
  { value: "112+", label: "Countries protected globally" },
  { value: "55K+", label: "Clients secured every day" },
  { value: "99.99%", label: "Platform uptime, measured" },
  { value: "<60s", label: "Mean time to first response" },
];

export default function Metrics() {
  return (
    <section className="section metrics" id="metrics">
      <div className="section-inner">
        <Reveal className="section-head metrics-head">
          <p className="kicker">Proof, not promises</p>
          <h2 className="h2">Protection at a global scale.</h2>
          <p className="lede">
            From small teams to critical infrastructure, the numbers behind the sphere keep growing.
          </p>
        </Reveal>
        <div className="metric-grid">
          {metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 80}>
              <div className="metric">
                <span className="metric-num">{metric.value}</span>
                <span className="metric-lbl">{metric.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
