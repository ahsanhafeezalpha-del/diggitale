import Reveal from "./Reveal";
import { BrandMark, ChevronIcon, ArrowIcon } from "./Icons";

export default function FinalCta() {
  return (
    <section className="section final" id="final">
      <div className="section-inner">
        <Reveal>
          <div className="final-panel">
            <span className="final-mark"><BrandMark /></span>
            <p className="kicker">Your move</p>
            <h2 className="h2">
              Secure the sphere.
              <br />
              Protect what matters.
            </h2>
            <p className="lede">
              Give your infrastructure the sentinel it deserves. Start small, scale quietly,
              sleep better.
            </p>
            <div className="final-actions">
              <a className="btn" href="#pricing">
                Get free plan <ChevronIcon />
              </a>
              <a className="btn btn-ghost" href="#platform">
                Meet Sentinel <ArrowIcon />
              </a>
            </div>
            <p className="final-note">No credit card · Set up in minutes · Cancel anytime</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
