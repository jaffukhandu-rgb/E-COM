import { ImageResponse } from "next/og";

export const alt = "Spraylite cooking spray collection — independent frontend assessment";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generate a shareable PNG at build time without loading external assets.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", padding: "64px 78px",
        background: "linear-gradient(130deg, #11160e, #263d28)",
        color: "#f8f7f1",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
          <span style={{ color: "#f5c849", fontWeight: 700, letterSpacing: 3 }}>SPRAYLITE</span>
          <span style={{ color: "#dce6d5", fontSize: 22 }}>FRONTEND ASSESSMENT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.12 }}>Every great meal</span>
          <span style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.12 }}>starts with <span style={{ color: "#f5c849" }}>a spray.</span></span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", width: "100%", gap: 10 }}>
            {["#a5b47b", "#e6a86d", "#8bb0c5", "#be9c73"].map(color => (
              <div key={color} style={{ display: "flex", flex: 1, height: 8, borderRadius: 4, backgroundColor: color }} />
            ))}
          </div>
          <span style={{ fontSize: 24, color: "#dce6d5" }}>Olive Oil · Butter Flavour · Natural · Rice Bran Oil</span>
          <span style={{ fontSize: 19, color: "#c4d0bd" }}>Independent demonstration · Not the official store</span>
        </div>
      </div>
    ),
    size,
  );
}
