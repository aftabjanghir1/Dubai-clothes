import { ImageResponse } from "next/og";

export const alt = "Dubai Cloth & Shoes, Multan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "#1f3f94",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#f0a830" }}>Mumtazabad Market Road, Multan</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 18 }}>Dubai Cloth &amp; Shoes</div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 24, opacity: 0.85 }}>
          Affordable shoes and clothing. Order on WhatsApp.
        </div>
      </div>
    ),
    size,
  );
}
