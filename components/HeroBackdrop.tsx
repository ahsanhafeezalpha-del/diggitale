const POSTER = "/hero-poster.webp";

export default function HeroBackdrop() {
  return (
    <div
      className="bg"
      aria-hidden="true"
      style={{ backgroundImage: `url("${POSTER}")` }}
    />
  );
}
