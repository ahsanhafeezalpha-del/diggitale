import SiteHeader from "./SiteHeader";
import HeroBackdrop from "./HeroBackdrop";
import { PlayIcon, ShieldIcon, ChevronIcon } from "./Icons";

const POSTER = "/hero-poster.webp";

export default function Hero({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <div className="page" id={showHeader ? "top" : undefined}>
      <div className="card">
        <HeroBackdrop />
        <div className="tint" />

        <div className="stack">
          {showHeader && <SiteHeader />}

          <div className="hero-blk">
            <div className="hero-copy">
              <p className="eyebrow">Your digital growth partner</p>
              <h1>
                We build premium digital experiences that earn trust and convert.
              </h1>

              <div className="tagrow">
                <span className="play" aria-hidden="true">
                  <PlayIcon />
                </span>
                <span className="tag">
                  Websites, apps, SEO and ads — built to grow.
                </span>
              </div>
            </div>

            <aside className="panel" aria-label="Full-service capabilities">
              <div className="panel-top">
                <div className="panel-heading">
                  <span className="p-title">Full-Service</span>
                  <span className="dot" aria-hidden="true" />
                </div>
                <span className="shield" aria-hidden="true">
                  <ShieldIcon />
                </span>
              </div>
              <p className="p-sub">
                Web &amp; Apps<br />Design &amp; SEO<br />Ads &amp; Growth
              </p>
              <div className="panel-progress">
                <div className="scale">
                  <span>Plan</span><span>Design</span><span>Build</span><span>Grow</span>
                </div>
                <div className="track"><i /></div>
              </div>
            </aside>
          </div>

          <div className="hero-bottom">
            <div className="stats">
              <div className="stat">
                <span className="num">5+</span>
                <span className="lbl">
                  Core services<br />under one roof
                </span>
              </div>
              <span className="slash" aria-hidden="true" />
              <div className="stat">
                <span className="num">13</span>
                <span className="lbl">
                  Industries in<br />our portfolio
                </span>
              </div>
            </div>

            <a className="meet" href="#final">
              <span className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  style={{ objectPosition: "60% 50%" }}
                  src={POSTER}
                  decoding="async"
                />
              </span>
              <b>Let&apos;s talk</b>
              <span className="knob"><ChevronIcon /></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
