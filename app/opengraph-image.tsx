import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Muhammad Khalil | Full-Stack Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(path.join(process.cwd(), "public", "images", "Profile.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const pills = ["Node.js", "NestJS", "React", "PostgreSQL", "LLM APIs"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "#0A0A0B",
          color: "#EDEDEF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 22, color: "#3B82F6", letterSpacing: 3, textTransform: "uppercase" }}>
            Backend Engineering & AI Automation
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, marginTop: 20, letterSpacing: -2 }}>
            Muhammad Khalil
          </div>
          <div style={{ fontSize: 36, color: "#A1A1AA", marginTop: 10 }}>
            Full-Stack Software Developer
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 44 }}>
            {pills.map((p) => (
              <div
                key={p}
                style={{
                  display: "flex",
                  padding: "8px 20px",
                  fontSize: 22,
                  border: "1px solid #26262A",
                  background: "#111113",
                  borderRadius: 999,
                  color: "#EDEDEF",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={360}
          height={360}
          style={{
            width: 360,
            height: 360,
            borderRadius: 180,
            border: "6px solid #3B82F6",
            objectFit: "cover",
          }}
        />
      </div>
    ),
    size,
  );
}
