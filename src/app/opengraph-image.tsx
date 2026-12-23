import { ImageResponse } from "next/og";

export const alt = "Leading Digitals: Technology that moves you forward";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image, drawn with the logo mark's geometry and the brand colours. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F3F6F5", padding: 72, justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 700 }}>
          <div style={{ fontSize: 30, color: "#1C7F7A", letterSpacing: 1 }}>LEADING DIGITALS</div>
          <div style={{ fontSize: 76, color: "#0B2340", lineHeight: 1.02, letterSpacing: -2 }}>Technology that moves you forward.</div>
          <div style={{ fontSize: 28, color: "#4B5D70" }}>Custom software · Automation · Infrastructure · Security · Digital</div>
        </div>
        <svg width="300" height="388" viewBox="0 0 456 590">
          <polygon fill="#65C7C4" points="110,60 268,187 397,29 455,73 281,288 118,157" />
          <polygon fill="#65C7C4" points="262,1 317,44 272,100 217,56" />
          <polygon fill="#2A5584" points="1,386 139,214 350,383 239,521 189,481 260,390 151,302 19,466" />
          <polygon fill="#2A5584" points="178,494 229,535 186,589 135,546" />
        </svg>
      </div>
    ),
    size,
  );
}
