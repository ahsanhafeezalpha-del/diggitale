import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

/* The entire stylesheet is ~9 kB gzipped. Inlining it in <head> removes the
   render-blocking CSS request and its network chain from the critical path. */
const GLOBAL_CSS = readFileSync(
  path.join(process.cwd(), "app", "globals.css"),
  "utf8"
);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Digital agency",
  keywords: [
    "diggitale",
    "digital agency",
    "web development agency",
    "mobile app development",
    "UI UX design",
    "SEO services",
    "social media marketing",
    "Meta ads",
    "Google Ads management",
    "e-commerce development",
    "voice agents",
    "AI automation",
  ],
  alternates: {
    canonical: "/",
    languages: { en: "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E6EDF6",
};

/* Adds the pre-paint class before the body parses so the hero never flashes. */
const PRE_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');
  if(!('animate' in Element.prototype))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  d.classList.add('pre');
  setTimeout(function(){d.classList.remove('pre')},4000);
})();`;

/* Exact original WAAPI entrance timeline, inlined at the end of the body so it
   starts as soon as the DOM is parsed — without waiting for React hydration. */
const ENTRANCE_SCRIPT = `(function(){var d=document.documentElement;
  if(!d.classList.contains('pre'))return;
  var EXPO="cubic-bezier(.16,1,.3,1)",SOFT="cubic-bezier(.22,.7,.25,1)",GLASS="cubic-bezier(.2,.75,.28,1)";
  var s=matchMedia("(max-width: 640px)").matches?0.86:1,running=[];
  function el(t){return typeof t==="string"?document.querySelector(t):t}
  function go(t,frames,dur,delay,easing){if(!t)return;running.push(t.animate(frames,{duration:dur*s,delay:delay*s,easing:easing,fill:"both"}))}
  function rise(t,delay,dur){go(el(t),[{clipPath:"inset(100% 0 -14% 0)",translate:"0 .16em"},{clipPath:"inset(-18% 0 -14% 0)",translate:"0 0"}],dur,delay,EXPO)}
  function lift(t,delay,dist,dur){go(el(t),[{opacity:0,translate:"0 "+dist},{opacity:1,translate:"0 0"}],dur,delay,SOFT)}
  function settle(t,delay,dur,from,dist){go(el(t),[{opacity:0,scale:from,translate:"0 "+dist},{opacity:1,scale:1,translate:"0 0"}],dur,delay,GLASS)}
  function anim(t,frames,delay,dur,easing){go(el(t),frames,delay,dur,easing)}
  lift(".brand",60,".55em",600);
  settle(".nav",150,700,0.99,".5em");
  settle(".cta",200,700,0.985,".5em");
  settle(".burger",150,700,0.9,".4em");
  lift(".eyebrow",300,".8em",520);
  var lines=document.querySelectorAll("h1 .sx");
  rise(lines[0],380,980);rise(lines[1],470,980);
  settle(".play",720,640,0.88,".3em");
  lift(".tag",770,".7em",560);
  settle(".panel",800,880,0.982,"1.4em");
  anim(".shield",[{scale:0.86},{scale:1}],700,1020,EXPO);
  anim(".dot",[{scale:0},{scale:1}],520,1080,EXPO);
  anim(".track i",[{scale:"0 1"},{scale:"1 1"}],820,1120,EXPO);
  var nums=document.querySelectorAll(".num"),lbls=document.querySelectorAll(".lbl");
  rise(nums[0],920,860);rise(nums[1],990,860);
  lift(lbls[0],1030,".6em",520);lift(lbls[1],1075,".6em",520);
  anim(".slash",[{scale:"1 0"},{scale:"1 1"}],700,1010,EXPO);
  settle(".meet",1140,820,0.985,"1.2em");
  Promise.all(running.map(function(a){return a.finished.catch(function(){})})).then(function(){
    d.classList.remove("pre");running.forEach(function(a){a.cancel()});running.length=0;
  });
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: PRE_SCRIPT }} />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: ENTRANCE_SCRIPT }} />
      </body>
    </html>
  );
}
