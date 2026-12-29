const POSTER = "/hero-poster.webp";
const SOURCE =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4";

export default function HeroVideo() {
  return (
    <video
      className="bg"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      data-src={SOURCE}
      disablePictureInPicture
      aria-hidden="true"
      poster={POSTER}
    />
  );
}
