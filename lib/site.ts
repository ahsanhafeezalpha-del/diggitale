/* TODO: set NEXT_PUBLIC_SITE_URL to your live domain before deploying,
   e.g. NEXT_PUBLIC_SITE_URL=https://www.digggitale.com in your host's env vars.
   This drives canonical URLs, Open Graph, robots.txt and sitemap.xml. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.digggitale.com").replace(
  /\/$/,
  ""
);

export const SITE_NAME = "diggitale";
export const SITE_ALTERNATE_NAMES = ["digggitale", "digggitale.com"];
export const SITE_EMAIL = "Info@digggitale.com";
export const SITE_TITLE = "diggitale — Web & App Development, UI/UX, SEO & Ads Agency";
export const SITE_DESCRIPTION =
  "diggitale is a full-service digital agency building websites, mobile apps, UI/UX design, SEO, social media and Meta & Google Ads campaigns that earn trust and convert.";
