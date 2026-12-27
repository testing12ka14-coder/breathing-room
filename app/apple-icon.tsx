import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const alt = "MY MONEY FLOW app icon";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 38,
        background: "#0B1424",
        color: "#67E8F9",
        fontSize: 112,
        fontWeight: 800,
        letterSpacing: -12,
      }}
    >
      MF
    </div>,
    size,
  );
}
