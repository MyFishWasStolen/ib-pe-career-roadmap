import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "IB/PE Career Roadmap";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #26215C 0%, #04342C 50%, #4A1B0C 100%)",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: 28,
              color: "#AFA9EC",
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Career Roadmap
          </p>
          <h1
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            IB/PE Career Roadmap
          </h1>
          <p
            style={{
              fontSize: 36,
              color: "#E1F5EE",
              maxWidth: 900,
            }}
          >
            BBA → Investment Banking → Private Equity
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}
