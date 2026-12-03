import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "diggitale — Websites, Apps & Growth That Move Business",
  description:
    "diggitale is a digital agency building websites, mobile apps, UI/UX, SEO, social media and Meta/Google Ads campaigns that help businesses grow.",
  applicationName: "diggitale",
  authors: [{ name: "diggitale" }],
  keywords: [
    "diggitale",
    "web development",
    "mobile app development",
    "UI UX design",
    "SEO",
    "social media marketing",
    "Meta ads",
    "Google Ads",
  ],
  openGraph: {
    title: "diggitale — Digital that works as hard as you do",
    description: "Websites, apps, SEO and ads — built to grow your business.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E6EDF6",
};

const PRE_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');
  if(!('animate' in Element.prototype))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  d.classList.add('pre');
  setTimeout(function(){d.classList.remove('pre')},4000);
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=block"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: PRE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
