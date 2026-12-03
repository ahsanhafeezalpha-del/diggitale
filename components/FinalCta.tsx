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
            <h2 className="h2">Let&apos;s grow your business.</h2>
            <p className="lede">
              Tell us what you&apos;re building. We&apos;ll bring the design, the code and the growth plan.
            </p>
            <div className="final-actions">
              <a className="btn" href="mailto:Info@digggitale.com">
                Email us <ChevronIcon />
              </a>
              <a className="btn btn-ghost" href="tel:+923072793796">
                Call / WhatsApp <ArrowIcon />
              </a>
            </div>
            <p className="final-note">
              Info@digggitale.com · Pricing: Sale@digggitale.com · +92 307 2793796
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
