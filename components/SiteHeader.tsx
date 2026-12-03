"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { BrandMark, HomeIcon, GridIcon, ChevronIcon } from "./Icons";

export default function SiteHeader() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const b = buttonRef.current;
    const m = menuRef.current;
    if (!b || !m) return;

    const set = (open: boolean) => {
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) m.setAttribute("data-open", "");
      else m.removeAttribute("data-open");
    };

    const onButton = (e: MouseEvent) => {
      e.stopPropagation();
      set(b.getAttribute("aria-expanded") !== "true");
    };
    const onMenu = (e: MouseEvent) => {
      e.stopPropagation();
      if ((e.target as HTMLElement).closest("a")) set(false);
    };
    const onDocument = (e: MouseEvent) => {
      if (!m.contains(e.target as Node) && e.target !== b) set(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && b.getAttribute("aria-expanded") === "true") {
        set(false);
        b.focus();
      }
    };
    const wide = window.matchMedia("(min-aspect-ratio: 1/1)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) set(false);
    };

    b.addEventListener("click", onButton);
    m.addEventListener("click", onMenu);
    document.addEventListener("click", onDocument);
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onChange);

    return () => {
      b.removeEventListener("click", onButton);
      m.removeEventListener("click", onMenu);
      document.removeEventListener("click", onDocument);
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <div className="row">
      <a
        className="brand l t"
        style={{ "--x": 68, "--y": 47 } as CSSProperties}
        href="#top"
      >
        <BrandMark className="mark" />
        <b className="sx" style={{ "--sx": 0.894 } as CSSProperties}>ConSentinel</b>
      </a>

      <button
        ref={buttonRef}
        className="burger"
        type="button"
        aria-label="Open menu"
        aria-expanded="false"
        aria-controls="site-menu"
      >
        <i />
        <i />
      </button>

      <div className="menu" id="site-menu" ref={menuRef}>
        <nav className="nav" aria-label="Primary">
          <i className="n-home">
            <HomeIcon />
          </i>
          <a className="n-explore" href="#features">Explore</a>
          <hr className="n-div" />
          <i className="n-grid">
            <GridIcon />
          </i>
          <a className="n-product" href="#platform">Product</a>
        </nav>
        <a
          className="cta l t r"
          style={{ "--x": 58, "--y": 30 } as CSSProperties}
          href="#pricing"
        >
          <span>Get free plan</span>
          <span className="knob">
            <ChevronIcon />
          </span>
        </a>
      </div>
    </div>
  );
}
