import Reveal from "./Reveal";
import { CheckIcon, ArrowIcon } from "./Icons";
import { services } from "@/lib/services";

export default function ServicesDetail() {
  return (
    <section className="section services-detail" id="services-list">
      <div className="section-inner">
        <Reveal className="section-head">
          <p className="kicker">What we do</p>
          <h2 className="h2">Everything you need. One accountable team.</h2>
          <p className="lede">
            Strategy, design, engineering and growth under one roof — pick any service to explore
            deliverables, benchmarks, facts and examples.
          </p>
        </Reveal>

        <div className="feature-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={(index % 2) * 70}>
                <article className="f-card" id={service.slug}>
                  <span className="f-num">{String(index + 1).padStart(2, "0")}</span>
                  <div className="f-icon"><Icon /></div>
                  <h3 className="f-title">{service.title}</h3>
                  <p className="f-body">{service.summary}</p>
                  <ul className="check-list s-detail-list">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="f-link" href={`/services/${service.slug}`}>
                    Explore {service.navTitle.toLowerCase()} <ArrowIcon />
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
