import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dynamic Open Graph image (blueprint PHASE 14). Inline styles only — no Tailwind.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(60% 80% at 20% 20%, rgba(99,102,241,0.30), transparent 70%), #0A0A0F",
          color: "#F0F0F5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            color: "#A5B4FC",
            fontSize: 28,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#10B981",
            }}
          />
          {site.availability}
        </div>

        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginTop: 28,
            maxWidth: 900,
          }}
        >
          I build interfaces people actually enjoy using.
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 32,
          }}
        >
          <span style={{ fontWeight: 700 }}>
            {site.name}
            <span style={{ color: "#6366F1" }}>.</span>
          </span>
          <span style={{ color: "#7A7A8C", fontSize: 26 }}>{site.role}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
