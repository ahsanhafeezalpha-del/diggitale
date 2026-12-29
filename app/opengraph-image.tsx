import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

export const alt = `${SITE_NAME} — websites, apps, UI/UX, SEO and ads that grow your business`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #E6EDF6 0%, #F6F9FD 55%, #DCE7F5 100%)",
          color: "#020C21",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: "#0F1B31",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            d
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em" }}>
            {SITE_NAME}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
            Premium digital experiences that earn trust and convert.
          </div>
          <div style={{ fontSize: 26, color: "#4D5B77" }}>
            Web &amp; Apps · UI/UX · SEO · Social · Meta &amp; Google Ads
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(74,120,176,0.28)",
            paddingTop: 24,
            fontSize: 22,
            color: "#4D5B77",
          }}
        >
          <span>{SITE_TITLE}</span>
          <span>{SITE_URL.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
