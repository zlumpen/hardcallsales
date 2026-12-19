import { ImageResponse } from "next/og";

// Delningsbild (LinkedIn, Slack, m.fl.) för hela sajten.
export const alt = "Hard Call Sales — B2B-mötesbokning och leadgenerering för IT & SaaS";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0A0A0A 0%, #14101C 60%, #2A1B45 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#9B7BC7" }}>HARD CALL SALES</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.08, maxWidth: 980 }}>
            Vi bygger B2B-pipelines för IT- och SaaS-bolag
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#A8A8A8", marginTop: 28 }}>
            Mötesbokning · Leadgenerering · Stockholm & Malta
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#EDEDED" }}>hardcallsales.com</div>
      </div>
    ),
    size,
  );
}
