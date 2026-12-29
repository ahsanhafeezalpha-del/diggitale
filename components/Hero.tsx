import type { CSSProperties } from "react";
import SiteHeader from "./SiteHeader";
import HeroVideo from "./HeroVideo";
import Entrance from "./Entrance";
import { PlayIcon, ShieldIcon, ChevronIcon } from "./Icons";

const POSTER =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png";

export default function Hero({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <div className="page" id="top">
      <div className="card">
        <HeroVideo />
        <div className="tint" />

        <div className="stack">
          {showHeader && <SiteHeader />}

          <div className="hero-blk">
            <p
              className="eyebrow l c sx"
              style={{ "--x": 65.7, "--y": -209.2, "--sx": 0.9293 } as CSSProperties}
            >
              Your digital growth partner
            </p>
            <h1 className="l c" style={{ "--x": 62.6, "--y": -167.3 } as CSSProperties}>
              <span className="sx" style={{ "--sx": 0.9431 } as CSSProperties}>We build premium digital </span>
              <br />
              <span className="sx" style={{ "--sx": 0.9792 } as CSSProperties}> experiences that earn trust</span>
              <br />
              <span className="sx" style={{ "--sx": 0.9792 } as CSSProperties}>  and convert.</span>
            </h1>

            <div className="tagrow">
              <span className="play l c" style={{ "--x": 66, "--y": 34 } as CSSProperties}>
                <PlayIcon />
              </span>
              <span
                className="tag l c sx"
                style={{ "--x": 131, "--y": 48.7, "--sx": 0.8973 } as CSSProperties}
              >
                Websites, apps, SEO and ads — built to grow.
              </span>
            </div>

            <aside className="panel l c r" style={{ "--x": 58, "--y": -165 } as CSSProperties}>
              <span className="p-title sx" style={{ "--sx": 0.8707 } as CSSProperties}>Full-Service</span>
              <span className="dot" />
              <span className="shield">
                <ShieldIcon />
              </span>
              <p className="p-sub sx" style={{ "--sx": 0.8899 } as CSSProperties}>
                Web &amp; Apps<br />Design &amp; SEO<br />Ads &amp; Growth
              </p>
              <div className="scale">
                <span>Plan</span><span>Design</span><span>Build</span><span>Grow</span>
              </div>
              <div className="track"><i /></div>
            </aside>
          </div>

          <div className="row">
            <div className="stats">
              <div className="stat">
                <span className="num l b sx" style={{ "--x": 64, "--y": 60.4, "--sx": 1 } as CSSProperties}>5+</span>
                <span className="lbl l b sx" style={{ "--x": 295, "--y": 73.2, "--sx": 0.9634 } as CSSProperties}>
                  Core services<br />under one roof
                </span>
              </div>
              <span className="slash l b" style={{ "--x": 418, "--y": 76 } as CSSProperties} />
              <div className="stat">
                <span className="num l b sx" style={{ "--x": 480, "--y": 60.4, "--sx": 0.9858 } as CSSProperties}>13</span>
                <span className="lbl l b sx" style={{ "--x": 716, "--y": 96.7, "--sx": 0.9209 } as CSSProperties}>
                  Industries in<br />our portfolio
                </span>
              </div>
            </div>

            <a className="meet l b r" style={{ "--x": 59, "--y": 66 } as CSSProperties} href="#final">
              <span className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" style={{ objectPosition: "60% 50%" }} src={POSTER} />
              </span>
              <b>Let&apos;s talk</b>
              <span className="knob"><ChevronIcon /></span>
            </a>
          </div>
        </div>
      </div>
      <Entrance />
    </div>
  );
}
