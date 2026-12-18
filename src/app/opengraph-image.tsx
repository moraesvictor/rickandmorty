import { ImageResponse } from "next/og"

export const alt = "Rick and Morty Explorer: characters, planets and residents from the show"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#252525",
          borderBottom: "16px solid #BFDE42",
        }}
      >
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05 }}>
          <span style={{ color: "#BFDE42" }}>Rick and Morty</span>
        </div>
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05, color: "#42B4CA" }}>
          Explorer
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 40, color: "#F5F5F5" }}>
          Characters, planets and residents from the show
        </div>
      </div>
    ),
    { ...size }
  )
}
