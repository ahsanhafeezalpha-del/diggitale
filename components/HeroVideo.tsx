"use client";

import { useEffect, useRef } from "react";

const POSTER = "/hero-poster.webp";
const SOURCE =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4";

type Connection = { saveData?: boolean; effectiveType?: string };

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;

    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const dataSaver =
      connection?.saveData ||
      connection?.effectiveType === "2g" ||
      connection?.effectiveType === "slow-2g";
    if (q.matches || dataSaver) return; // keep the lightweight poster only

    const sync = () => {
      if (q.matches || document.hidden) {
        v.pause();
        if (q.matches) v.currentTime = 0;
      } else {
        void v.play().catch(() => {});
      }
    };

    const attach = () => {
      if (v.src) return;
      v.src = SOURCE;
      v.load();
      sync();
    };

    let timer: number | undefined;
    const scheduleMobile = () => {
      // Defer the 4.7 MB video until after load + LCP on narrow screens.
      timer = window.setTimeout(attach, 1200);
    };

    if (window.matchMedia("(max-width: 899px)").matches) {
      if (document.readyState === "complete") scheduleMobile();
      else window.addEventListener("load", scheduleMobile, { once: true });
    } else {
      attach();
    }

    q.addEventListener("change", sync);
    const onVisibility = () => {
      if (!document.hidden) sync();
    };
    document.addEventListener("visibilitychange", onVisibility);
    v.addEventListener("canplay", sync);

    return () => {
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
      v.removeEventListener("canplay", sync);
      window.removeEventListener("load", scheduleMobile);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="bg"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      poster={POSTER}
    />
  );
}
