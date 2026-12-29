import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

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

const VIDEO_SCRIPT = `(function(){var v=document.querySelector(".bg[data-src]");if(!v)return;
  var q=matchMedia("(prefers-reduced-motion: reduce)"),c=navigator.connection;
  if(q.matches||c&&(c.saveData||c.effectiveType==="2g"||c.effectiveType==="slow-2g"))return;
  function sync(){if(q.matches||document.hidden){v.pause();if(q.matches)v.currentTime=0}
    else if(v.hasAttribute("src"))void v.play().catch(function(){})}
  function attach(){if(!v.hasAttribute("src")){v.src=v.dataset.src;v.load()}sync()}
  function schedule(){setTimeout(attach,1200)}
  if(document.readyState==="complete")schedule();else addEventListener("load",schedule,{once:true});
  q.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  v.addEventListener("canplay",sync);
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/hero-poster.webp"
          as="image"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: VIDEO_SCRIPT }} />
      </body>
    </html>
  );
}
