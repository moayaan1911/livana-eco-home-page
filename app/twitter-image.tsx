import { ImageResponse } from "next/og";

export const alt = "Livana Eco - India's Smartest Real Estate Ecosystem";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#faf8ff",
          padding: "60px",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            marginBottom: 40,
            boxShadow: "0 20px 60px rgba(141, 81, 255, 0.3)",
            background: "linear-gradient(135deg, #8D51FF 0%, #B18CFF 100%)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: "-0.08em",
          }}
        >
          LE
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#0a0612",
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: 20,
          }}
        >
          Livana Eco
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: "#8D51FF",
            textAlign: "center",
            lineHeight: 1.4,
            maxWidth: 700,
            letterSpacing: "-0.01em",
          }}
        >
          India's Smartest Real Estate Ecosystem
        </div>

        {/* Divider line */}
        <div
          style={{
            width: 80,
            height: 4,
            borderRadius: 2,
            background: "#8D51FF",
            marginTop: 36,
            marginBottom: 36,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: 24,
            color: "#666666",
            textAlign: "center",
            maxWidth: 600,
            lineHeight: 1.5,
          }}
        >
          Find roommates, verified rentals, and trusted brokers
        </div>

        {/* Rating badge */}
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 28px",
            borderRadius: 100,
            background: "#f5f0ff",
            border: "1.5px solid #e0d4ff",
          }}
        >
          <span style={{ fontSize: 20, color: "#8D51FF" }}>
            ⭐⭐⭐⭐⭐
          </span>
          <span style={{ fontSize: 20, color: "#0a0612", fontWeight: 700 }}>
            Verified Rentals
          </span>
          <span style={{ fontSize: 18, color: "#888888" }}>
            | Roommates | Brokers
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
