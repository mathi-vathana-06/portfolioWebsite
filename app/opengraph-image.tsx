import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/constants";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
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
          padding: "64px",
          background:
            "radial-gradient(circle at 18% 20%, #312E81 0%, #0B1120 48%), radial-gradient(circle at 85% 80%, #0E7490 0%, #0B1120 55%)",
          backgroundColor: "#0B1120",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            MS
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#06B6D4",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Portfolio · 2+ Years Experience
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "68px", fontWeight: 800, lineHeight: 1.05 }}>
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#CBD5E1",
            }}
          >
            {SITE_CONFIG.role}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94A3B8",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            {SITE_CONFIG.heroBio}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "18px",
            color: "#E2E8F0",
          }}
        >
          {["React & Next.js", "TypeScript", "Tailwind CSS", "UI/UX & Figma"].map(
            (pill) => (
              <div
                key={pill}
                style={{
                  padding: "10px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "rgba(255,255,255,0.08)",
                }}
              >
                {pill}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
