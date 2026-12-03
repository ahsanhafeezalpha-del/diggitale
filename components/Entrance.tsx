"use client";

import { useEffect } from "react";

type Frames = Keyframe[];

export default function Entrance() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("pre")) return;

    const EXPO = "cubic-bezier(.16,1,.3,1)";
    const SOFT = "cubic-bezier(.22,.7,.25,1)";
    const GLASS = "cubic-bezier(.2,.75,.28,1)";
    const s = window.matchMedia("(max-width: 640px)").matches ? 0.86 : 1;
    const running: Animation[] = [];
    const q = (selector: string) => document.querySelector<HTMLElement>(selector);
    const qa = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));
    const el = (target: string | HTMLElement | null) =>
      typeof target === "string" ? q(target) : target;

    const go = (target: HTMLElement | null, frames: Frames, dur: number, delay: number, easing: string) => {
      if (!target) return;
      running.push(
        target.animate(frames, {
          duration: dur * s,
          delay: delay * s,
          easing,
          fill: "both",
        })
      );
    };

    const rise = (target: string | HTMLElement | null, delay: number, dur: number) =>
      go(
        el(target),
        [
          { clipPath: "inset(100% 0 -14% 0)", translate: "0 .16em" },
          { clipPath: "inset(-18% 0 -14% 0)", translate: "0 0" },
        ],
        dur,
        delay,
        EXPO
      );

    const lift = (target: string | HTMLElement | null, delay: number, dist = ".7em", dur = 560) =>
      go(
        el(target),
        [
          { opacity: 0, translate: "0 " + dist },
          { opacity: 1, translate: "0 0" },
        ],
        dur,
        delay,
        SOFT
      );

    const settle = (
      target: string | HTMLElement | null,
      delay: number,
      dur = 760,
      from = 0.985,
      dist = "1.1em"
    ) =>
      go(
        el(target),
        [
          { opacity: 0, scale: from, translate: "0 " + dist },
          { opacity: 1, scale: 1, translate: "0 0" },
        ],
        dur,
        delay,
        GLASS
      );

    const animate = (target: string | HTMLElement | null, frames: Frames, delay: number, dur: number, easing: string) =>
      go(el(target), frames, dur, delay, easing);

    lift(".brand", 60, ".55em", 600);
    settle(".nav", 150, 700, 0.99, ".5em");
    settle(".cta", 200, 700, 0.985, ".5em");
    settle(".burger", 150, 700, 0.9, ".4em");
    lift(".eyebrow", 300, ".8em", 520);

    const headlineLines = qa("h1 .sx");
    rise(headlineLines[0], 380, 980);
    rise(headlineLines[1], 470, 980);

    settle(".play", 720, 640, 0.88, ".3em");
    lift(".tag", 770, ".7em", 560);
    settle(".panel", 800, 880, 0.982, "1.4em");
    animate(".shield", [{ scale: 0.86 }, { scale: 1 }], 700, 1020, EXPO);
    animate(".dot", [{ scale: 0 }, { scale: 1 }], 520, 1080, EXPO);
    animate(".track i", [{ scale: "0 1" }, { scale: "1 1" }], 820, 1120, EXPO);

    const numbers = qa(".num");
    const labels = qa(".lbl");
    rise(numbers[0], 920, 860);
    rise(numbers[1], 990, 860);
    lift(labels[0], 1030, ".6em", 520);
    lift(labels[1], 1075, ".6em", 520);
    animate(".slash", [{ scale: "1 0" }, { scale: "1 1" }], 700, 1010, EXPO);
    settle(".meet", 1140, 820, 0.985, "1.2em");

    Promise.all(running.map((a) => a.finished.catch(() => {}))).then(() => {
      root.classList.remove("pre");
      running.forEach((a) => a.cancel());
      running.length = 0;
    });
  }, []);

  return null;
}
