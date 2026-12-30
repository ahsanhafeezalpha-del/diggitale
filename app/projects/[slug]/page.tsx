import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import PageNav from "@/components/PageNav";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import SiteFooter from "@/components/SiteFooter";
import { ArrowIcon, CheckIcon, ChevronIcon } from "@/components/Icons";
import { allCaseStudies, getCaseStudy } from "@/lib/portfolio";
import { getService } from "@/lib/services";
import type { Service } from "@/lib/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const CATEGORY_SERVICES: Record<string, string[]> = {
  food: ["web-development", "ui-ux-design", "seo"],
  fitness: ["web-development", "mobile-app-development", "meta-google-ads"],
  beauty: ["web-development", "ui-ux-design", "seo"],
  "real-estate": ["web-development", "seo", "meta-google-ads"],
  ecommerce: ["web-development", "ui-ux-design", "meta-google-ads"],
  portfolio: ["web-development", "ui-ux-design", "seo"],
  education: ["web-development", "ui-ux-design", "mobile-app-development"],
  streaming: ["web-development", "mobile-app-development", "ui-ux-design"],
  ai: ["web-development", "ai-automation", "ui-ux-design"],
  mobility: ["mobile-app-development", "web-development", "ui-ux-design"],
  healthcare: ["mobile-app-development", "web-development", "voice-agents"],
  gaming: ["web-development", "ui-ux-design"],
  "voice-agents": ["voice-agents", "ai-automation", "web-development"],
  "ai-automation": ["ai-automation", "voice-agents", "web-development"],
};

export function generateStaticParams() {
  return allCaseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `/projects/${study.slug}`;
  const title = `${study.name} case study`;
  const description = `${study.description} A ${study.category.label.toLowerCase()} project by diggitale.`;
  const image = new URL(study.image, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      images: [{ url: image, alt: `${study.name} preview` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const pageUrl = `${SITE_URL}/projects/${study.slug}`;
  const external = study.href?.startsWith("http");
  const linkLabel = study.linkLabel ?? "View live site";
  const CategoryIcon = study.category.icon;

  const sameCategory = allCaseStudies.filter(
    (item) => item.category.id === study.category.id && item.slug !== study.slug
  );
  const fallback = allCaseStudies.filter(
    (item) => item.category.id !== study.category.id
  );
  const related = [...sameCategory, ...fallback].slice(0, 3);

  const serviceSlugs = CATEGORY_SERVICES[study.category.id] ?? ["web-development"];
  const relatedServices = serviceSlugs
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is Service => Boolean(service));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: study.name, item: pageUrl },
        ],
      },
      {
        "@type": "CreativeWork",
        name: `${study.name} case study`,
        description: study.challenge,
        url: pageUrl,
        image: new URL(study.image, SITE_URL).toString(),
        genre: study.category.label,
        creator: { "@id": `${SITE_URL}/#organization` },
        about: study.description,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageNav current="projects" />

      <main id="main">
        <section className="phero svc-hero case-hero">
          <div className="phero-inner">
            <Reveal>
              <nav className="svc-breadcrumb" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/projects">Projects</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{study.name}</span>
              </nav>

              <div className="svc-hero-head">
                <span className="svc-hero-icon" aria-hidden="true">
                  <CategoryIcon />
                </span>
                <p className="kicker">{study.category.label}</p>
              </div>

              <h1 className="h2">{study.name}</h1>
              <p className="lede">{study.description}</p>

              <div className="phero-badges">
                <span>{study.category.label}</span>
                <span>Case study</span>
                {study.href && <span>{linkLabel}</span>}
                {study.video && <span>Video preview</span>}
              </div>

              <div className="svc-hero-actions">
                {study.href && (
                  <a
                    className="btn"
                    href={study.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {linkLabel} <ArrowIcon />
                  </a>
                )}
                <a
                  className={study.href ? "btn btn-ghost" : "btn"}
                  href="/contact"
                >
                  Start a project <ChevronIcon />
                </a>
              </div>
            </Reveal>

            <Reveal className="case-media-wrap">
              <figure className="case-media">
                {study.video ? (
                  <video
                    className="case-media-video"
                    controls
                    preload="none"
                    playsInline
                    poster={study.image}
                    aria-label={`${study.name} preview video`}
                  >
                    <source src={study.video} type="video/mp4" />
                  </video>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={study.image}
                    alt={`${study.name} preview`}
                    fetchPriority="high"
                    decoding="async"
                  />
                )}
                <figcaption>
                  {study.video
                    ? `${study.name} — recorded gameplay preview`
                    : `${study.name} — ${study.category.label.toLowerCase()} project preview`}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="section" id="overview">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">The project</p>
              <h2 className="h2">How {study.name} came together.</h2>
              <p className="lede">{study.category.blurb}</p>
            </Reveal>

            <div className="case-overview-grid">
              <div className="case-story">
                <Reveal>
                  <article className="case-block">
                    <p className="kicker">The challenge</p>
                    <h3>What needed solving</h3>
                    <p>{study.challenge}</p>
                  </article>
                </Reveal>

                <Reveal delay={60}>
                  <article className="case-block">
                    <p className="kicker">What we built</p>
                    <h3>The approach</h3>
                    <p>{study.approach}</p>
                  </article>
                </Reveal>

                <Reveal delay={120}>
                  <article className="case-block">
                    <p className="kicker">Highlights</p>
                    <h3>What stands out</h3>
                    <ul className="case-highlights">
                      {study.highlights.map((item) => (
                        <li key={item}>
                          <CheckIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </div>

              <Reveal delay={80} className="case-aside-wrap">
                <aside className="case-aside" aria-label="Project details">
                  <p className="kicker">At a glance</p>
                  <h3>Project details</h3>

                  <dl className="case-facts">
                    <div>
                      <dt>Industry</dt>
                      <dd>{study.category.label}</dd>
                    </div>
                    <div>
                      <dt>Scope</dt>
                      <dd>{study.category.blurb}</dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>
                        {study.href
                          ? "Live link available"
                          : study.video
                            ? "Playable preview available"
                            : "Preview in progress"}
                      </dd>
                    </div>
                  </dl>

                  {relatedServices.length > 0 && (
                    <div className="case-aside-services">
                      <span className="case-aside-label">Related services</span>
                      <div className="case-aside-links">
                        {relatedServices.map((service) => (
                          <a key={service.slug} href={`/services/${service.slug}`}>
                            {service.title} <ArrowIcon />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {study.href ? (
                    <a
                      className="btn"
                      href={study.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {linkLabel} <ArrowIcon />
                    </a>
                  ) : (
                    <a className="btn" href="/contact">
                      Discuss a similar build <ArrowIcon />
                    </a>
                  )}
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="more-work">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="kicker">More work</p>
              <h2 className="h2">See another project in action.</h2>
              <p className="lede">
                Explore more of our work or pick an industry from the full portfolio.
              </p>
            </Reveal>

            <div className="work-grid">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={(index % 3) * 70}>
                  <a
                    className="work-card"
                    href={`/projects/${item.slug}`}
                    aria-label={`Read the ${item.name} case study`}
                  >
                    <div className="work-thumb" style={{ "--hue": item.hue } as CSSProperties}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={`${item.name} preview`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="work-thumb-tag">{item.category.label}</span>
                    </div>
                    <div className="work-meta">
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                      <span className="work-link">
                        Read case study <ArrowIcon />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="featured-actions">
              <a className="btn btn-ghost" href="/projects">
                Browse all projects <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {relatedServices.length > 0 && (
          <section className="section svc-others">
            <div className="section-inner">
              <Reveal className="section-head">
                <p className="kicker">Related services</p>
                <h2 className="h2">Services used in this project.</h2>
              </Reveal>

              <div className="other-services-grid">
                {relatedServices.map((service) => {
                  const Icon = service.icon;
                  return (
                    <a
                      key={service.slug}
                      className="other-service-card"
                      href={`/services/${service.slug}`}
                    >
                      <span className="other-service-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="other-service-copy">
                        <b>{service.title}</b>
                        <small>{service.badges[0]}</small>
                      </span>
                      <ArrowIcon />
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
