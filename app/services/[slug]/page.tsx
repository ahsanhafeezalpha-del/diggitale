import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import PageNav from "@/components/PageNav";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";
import { ArrowIcon, CheckIcon, ChevronIcon } from "@/components/Icons";
import { categories } from "@/lib/portfolio";
import { getService, services } from "@/lib/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const url = `/services/${service.slug}`;
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | ${SITE_NAME}`,
      description: service.metaDescription,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
  };
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="m10 1.8 2.4 5 5.5.8-4 3.9.9 5.5L10 14.5l-4.8 2.5.9-5.5-4-3.9 5.5-.8z" />
    </svg>
  );
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const pageUrl = `${SITE_URL}/services/${service.slug}`;

  const relatedProjects = categories
    .filter((category) => service.relatedCategories.includes(category.id))
    .flatMap((category) =>
      category.projects.map((project) => ({ ...project, categoryLabel: category.label }))
    )
    .slice(0, 6);

  const otherServices = services.filter((item) => item.slug !== service.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        name: service.title,
        description: service.metaDescription,
        url: pageUrl,
        provider: { "@id": `${SITE_URL}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} deliverables`,
          itemListElement: service.deliverables.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item },
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageNav current="services" />

      <main id="main">
        {/* Service Hero */}
        <section className="phero svc-hero">
          <div className="phero-inner">
            <Reveal>
              <nav className="svc-breadcrumb" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/services">Services</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{service.title}</span>
              </nav>

              <div className="svc-hero-head">
                <span className="svc-hero-icon" aria-hidden="true">
                  <Icon />
                </span>
                <p className="kicker">{service.title}</p>
              </div>

              <h1 className="h2">{service.heroTitle}</h1>
              <p className="lede">{service.heroLede}</p>

              <div className="phero-badges">
                {service.badges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>

              <div className="svc-hero-actions">
                <a className="btn" href="/contact">
                  Start a project <ChevronIcon />
                </a>
                <a className="btn btn-ghost" href="#benchmarks">
                  View benchmarks <ArrowIcon />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Demo Figures / KPIs */}
        <section className="section svc-metrics" id="metrics">
          <div className="section-inner">
            <div className="kpi-grid">
              {service.demoMetrics.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 60}>
                  <div className="kpi-card">
                    <span className="kpi-value">
                      {metric.value}
                      {metric.suffix && <em>{metric.suffix}</em>}
                    </span>
                    <span className="kpi-label">{metric.label}</span>
                    <span className="kpi-sub">{metric.sub}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="svc-demo-note">
              Illustrative demo figures shown for preview — replace with verified client metrics
              before publishing.
            </p>
          </div>
        </section>

        {/* Deliverables & Capabilities */}
        <section className="section" id="scope">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">Scope &amp; approach</p>
              <h2 className="h2">What&apos;s included in every engagement.</h2>
              <p className="lede">{service.summary}</p>
            </Reveal>

            <div className="svc-scope-grid">
              <Reveal>
                <div className="f-card svc-deliverables-card">
                  <p className="kicker">Deliverables</p>
                  <h3 className="f-title">Ready to use, built to last.</h3>
                  <ul className="check-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="btn" href="/contact">
                    Request a scope <ArrowIcon />
                  </a>
                </div>
              </Reveal>

              <div className="svc-cap-list">
                {service.capabilities.map((cap, index) => (
                  <Reveal key={cap.title} delay={index * 70}>
                    <article className="svc-cap-card">
                      <span className="f-num">0{index + 1}</span>
                      <h3>{cap.title}</h3>
                      <p>{cap.body}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benchmark / Roadmap Table */}
        <section className="section svc-table-section" id="benchmarks">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">Demo data &amp; benchmarks</p>
              <h2 className="h2">{service.benchmarkTable.title}</h2>
              <p className="lede">{service.benchmarkTable.subtitle}</p>
            </Reveal>

            <Reveal>
              <div className="svc-table-card">
                <div className="table-wrap" role="region" aria-label={service.benchmarkTable.title} tabIndex={0}>
                  <table className="svc-table">
                    <thead>
                      <tr>
                        {service.benchmarkTable.columns.map((col) => (
                          <th key={col} scope="col">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {service.benchmarkTable.rows.map((row) => (
                        <tr key={row[0]}>
                          <th scope="row">{row[0]}</th>
                          <td data-label={service.benchmarkTable.columns[1]}>{row[1]}</td>
                          <td data-label={service.benchmarkTable.columns[2]} className="svc-table-highlight">
                            {row[2]}
                          </td>
                          <td data-label={service.benchmarkTable.columns[3]}>{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="svc-table-foot">{service.benchmarkTable.footnote}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Key Facts */}
        <section className="section" id="facts">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">Quick facts</p>
              <h2 className="h2">How we keep quality consistent.</h2>
            </Reveal>

            <div className="facts-grid">
              {service.facts.map((fact, index) => (
                <Reveal key={fact.label} delay={index * 60}>
                  <div className="fact-card">
                    <span className="fact-label">{fact.label}</span>
                    <strong className="fact-value">{fact.value}</strong>
                    <p className="fact-detail">{fact.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Related Portfolio Projects */}
        {relatedProjects.length > 0 && (
          <section className="section" id="related-work">
            <div className="section-inner">
              <Reveal className="section-head">
                <p className="kicker">Related work</p>
                <h2 className="h2">See {service.navTitle.toLowerCase()} in our portfolio.</h2>
                <p className="lede">
                  Live sites, apps and previews connected to this capability.
                </p>
              </Reveal>

              <div className="work-grid">
                {relatedProjects.map((project, index) => {
                  const external = project.href?.startsWith("http");
                  const cardBody = (
                    <>
                      <div className="work-thumb" style={{ "--hue": project.hue } as CSSProperties}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={`${project.name} preview`}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="work-thumb-tag">{project.categoryLabel}</span>
                      </div>
                      <div className="work-meta">
                        <h4>{project.name}</h4>
                        <p>{project.description}</p>
                        <span className="work-link">
                          {project.linkLabel ?? "View site"} <ArrowIcon />
                        </span>
                      </div>
                    </>
                  );

                  return (
                    <Reveal key={`${project.categoryLabel}-${project.name}`} delay={(index % 3) * 60}>
                      {project.href ? (
                        <a
                          className="work-card"
                          href={project.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                        >
                          {cardBody}
                        </a>
                      ) : (
                        <div className="work-card">{cardBody}</div>
                      )}
                    </Reveal>
                  );
                })}
              </div>

              <div className="featured-actions">
                <a className="btn btn-ghost" href="/projects">
                  Browse all projects <ArrowIcon />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Service Testimonials */}
        <section className="section" id="testimonials">
          <div className="section-inner">
            <Reveal className="section-head testimonials-head">
              <p className="kicker">Client voices</p>
              <h2 className="h2">What teams value most.</h2>
              <p className="lede">
                Representative feedback on working with diggitale for {service.title.toLowerCase()}.
              </p>
            </Reveal>

            <div className="quote-grid">
              {service.testimonials.map((item, index) => (
                <Reveal key={`${item.initials}-${item.role}`} delay={index * 70}>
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

        {/* FAQs */}
        <section className="section" id="faq">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">Questions</p>
              <h2 className="h2">Common questions about {service.navTitle.toLowerCase()}.</h2>
            </Reveal>

            <div className="faq-list">
              {service.faqs.map((faq, index) => (
                <Reveal key={faq.question} delay={index * 50}>
                  <details className="faq-item" open={index === 0}>
                    <summary>
                      <span>{faq.question}</span>
                      <i aria-hidden="true" />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="section svc-others">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">Explore more</p>
              <h2 className="h2">Other services from diggitale.</h2>
            </Reveal>

            <div className="other-services-grid">
              {otherServices.map((item) => {
                const OtherIcon = item.icon;
                return (
                  <a
                    key={item.slug}
                    className="other-service-card"
                    href={`/services/${item.slug}`}
                  >
                    <span className="other-service-icon" aria-hidden="true">
                      <OtherIcon />
                    </span>
                    <span className="other-service-copy">
                      <b>{item.title}</b>
                      <small>{item.badges[0]}</small>
                    </span>
                    <ArrowIcon />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
