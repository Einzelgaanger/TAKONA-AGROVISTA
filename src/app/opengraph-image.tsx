import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Takona Agrovista Limited — Fresh Kenyan Herbs & Produce Exports";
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
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #022c22 0%, #064e3b 55%, #0f172a 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#047857",
              border: "2px solid rgba(52, 211, 153, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#fbbf24",
            }}
          >
            T
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "0.04em",
              }}
            >
              TAKONA AGROVISTA LIMITED
            </span>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#6ee7b7",
                textTransform: "uppercase",
              }}
            >
              Fresh Kenyan Produce Exports
            </span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(52, 211, 153, 0.14)",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              color: "#a7f3d0",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Nairobi, Kenya → Middle East &amp; Global Markets
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Farm-Fresh Kenyan Herbs &amp; Produce, Delivered by Air.
          </div>
        </div>

        {/* Bottom produce pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px", fontSize: "18px", color: "#d1fae5" }}>
            <span>Basil</span>
            <span style={{ color: "#fbbf24" }}>•</span>
            <span>Rosemary</span>
            <span style={{ color: "#fbbf24" }}>•</span>
            <span>Thyme</span>
            <span style={{ color: "#fbbf24" }}>•</span>
            <span>Oregano</span>
            <span style={{ color: "#fbbf24" }}>•</span>
            <span>Chillies</span>
            <span style={{ color: "#fbbf24" }}>•</span>
            <span>Avocados</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#fbbf24",
            }}
          >
            Cold-Chain Air Freight
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
