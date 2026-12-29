const POSTER = "/hero-poster.webp";

export default function HeroBackdrop() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="bg"
      src={POSTER}
      alt=""
      aria-hidden="true"
      fetchPriority="high"
      decoding="async"
    />
  );
}
