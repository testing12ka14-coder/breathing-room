import { ImageResponse } from "next/og";

export const alt = "MY MONEY FLOW — free budget planner, expense tracker and savings tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "76px 88px",
        background: "linear-gradient(135deg, #081321 0%, #10243A 58%, #123A42 100%)",
        color: "#F8FAFC",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 48 }}>
        <div style={{ display: "flex", width: 76, height: 76, alignItems: "center", justifyContent: "center", borderRadius: 20, background: "#0B1424", border: "2px solid #67E8F9", color: "#67E8F9", fontSize: 42, fontWeight: 800 }}>
          MF
        </div>
        <div style={{ display: "flex", color: "#A7F3D0", fontSize: 27, fontWeight: 700, letterSpacing: 5 }}>
          MY MONEY FLOW
        </div>
      </div>
      <div style={{ display: "flex", maxWidth: 1000, fontSize: 66, lineHeight: 1.08, fontWeight: 800, letterSpacing: -2 }}>
        Make your money easier to manage.
      </div>
      <div style={{ display: "flex", marginTop: 28, color: "#C7D7E8", fontSize: 30 }}>
        Free budget planner · Expense tracker · Savings tools
      </div>
      <div style={{ display: "flex", marginTop: 58, color: "#67E8F9", fontSize: 23 }}>
        m-money-flow.vercel.app
      </div>
    </div>,
    size,
  );
}
