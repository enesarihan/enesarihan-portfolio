import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same "E/" mark as app/icon.svg, full-bleed: iOS rounds the corners itself.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c0c0c" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path fill="#f2f2f1" d="M6.6 8h9v3.2H10.4v2.9h5v3.1h-5v3.6H15.6V24H6.6zM22.4 8H25.8l-5.4 16H17z" />
        </svg>
      </div>
    ),
    size,
  );
}
