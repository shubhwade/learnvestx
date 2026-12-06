import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "LearnVestX — Learn investing by doing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#080808";
  const paper = "#EDEAE3";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: ink,
          color: paper,
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="9" fill={paper} />
            <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 9 L13.4 13.4" strokeWidth="2.2" strokeOpacity="0.45" />
              <path d="M18.6 18.6 L23 23" strokeWidth="2.2" strokeOpacity="0.45" />
              <path d="M9 23 L23 9" strokeWidth="3.2" />
              <path d="M15.5 9 H23 V16.5" strokeWidth="3.2" />
            </g>
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>LearnVestX</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 0.95 }}>
            Learn the market.
          </div>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 0.95, color: "#8E8C85" }}>
            Risk nothing.
          </div>
        </div>
        <div style={{ display: "flex", gap: 32, fontSize: 26, color: "#8E8C85" }}>
          <span>₹1,00,000 virtual capital</span>
          <span>·</span>
          <span>Lessons & quizzes</span>
          <span>·</span>
          <span>Trading simulator</span>
        </div>
      </div>
    ),
    size
  );
}
