import Reveal from "./Reveal";

export default function PageHero({
  kicker,
  title,
  lede,
  badges = [],
  compact = false,
}: {
  kicker: string;
  title: string;
  lede: string;
  badges?: string[];
  compact?: boolean;
}) {
  return (
    <section className={compact ? "phero phero-compact" : "phero"}>
      <div className="phero-inner">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h1 className="h2">{title}</h1>
          <p className="lede">{lede}</p>
          {badges.length > 0 && (
            <div className="phero-badges">
              {badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
