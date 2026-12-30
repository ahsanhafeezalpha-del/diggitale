import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import PageNav from "@/components/PageNav";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import Testimonials from "@/components/Testimonials";
import SiteFooter from "@/components/SiteFooter";
import { ArrowIcon, CheckIcon, ChevronIcon } from "@/components/Icons";
import { categories } from "@/lib/portfolio";
import { getService, services } from "@/lib/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/* Descriptive <title> per service; the layout template appends the site name. */
const SEO_TITLES: Record<string, string> = {
  "web-development": "Web Development Services for Businesses",
  "mobile-app-development": "Mobile App Development for iOS & Android",
  "ui-ux-design": "UI/UX Design Services for Web & Mobile",
  seo: "SEO Services: Technical & On-Page SEO",
  "social-media": "Social Media Management Services",
  "meta-google-ads": "Meta Ads & Google Ads Management",
  "voice-agents": "AI Voice Agent Development",
  "ai-automation": "AI Workflow Automation Services",
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const url = `/services/${service.slug}`;
  const title = SEO_TITLES[service.slug] ?? service.title;
  return {
    title,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: service.metaDescription,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
  };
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
              </div>
            </Reveal>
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
                        {(project.href || project.video) && (
                          <span className="work-link">
                            {project.linkLabel ?? "View site"} <ArrowIcon />
                          </span>
                        )}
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

        <Testimonials slug={service.slug} />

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
