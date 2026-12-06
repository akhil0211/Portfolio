import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const dynamic = "force-static";

export const alt = "Akhil Yuvraj — MBA Candidate, Finance & Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "linear-gradient(135deg,#080F1F 0%,#111827 60%,#1e1b4b 100%)", color: "#F8FAFC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#D4AF37", fontSize: 26, letterSpacing: 6 }}>
          <div style={{ width: 56, height: 56, border: "2px solid #D4AF37", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>AY</div>
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{profile.fullName}</div>
          <div style={{ marginTop: 24, fontSize: 38, color: "#D4AF37" }}>MBA · Finance &amp; Marketing</div>
          <div style={{ marginTop: 12, fontSize: 28, color: "#94A3B8" }}>{profile.headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
