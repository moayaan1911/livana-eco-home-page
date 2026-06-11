import { ImageResponse } from "next/og";

export const alt = "Livana Eco - India's Smartest Rental Ecosystem";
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
          backgroundColor: "#0a0a0a",
          padding: "40px",
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "#8D51FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontSize: 40,
              color: "white",
              fontWeight: 900,
            }}
          >
            L
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}
        >
          Livana Eco
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "#a0a0a0",
            textAlign: "center",
            lineHeight: 1.4,
            maxWidth: 700,
          }}
        >
          India's Smartest Rental Ecosystem
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 24,
            fontSize: 20,
            color: "#666666",
            textAlign: "center",
          }}
        >
          Find roommates, verified rentals, and trusted brokers
        </div>

        {/* Rating badge */}
        <div
          style={{
            marginTop: 32,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 24px",
            borderRadius: 100,
            background: "#1a1a1a",
            border: "1px solid #333333",
          }}
        >
          <span style={{ fontSize: 18, color: "#8D51FF" }}>*****</span>
          <span style={{ fontSize: 18, color: "#ffffff", fontWeight: 600 }}>
            4.8 Rating
          </span>
          <span style={{ fontSize: 16, color: "#888888" }}>
            | 100+ Downloads
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
