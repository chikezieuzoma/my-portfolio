import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.displayName}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#121513", color: "#eef0e9" }}>
        <div style={{ display: "flex", width: 120, height: 10, background: "#b9f24a" }} />
        <div style={{ display: "flex", fontSize: 92, marginTop: 40 }}>{profile.displayName}</div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 20, color: "#b9f24a" }}>{profile.title}</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 40, color: "#a1aba4" }}>{profile.location}</div>
      </div>
    ),
    size,
  );
}
