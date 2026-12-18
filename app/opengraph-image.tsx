import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "MK Solutions: equipamiento FTTH e informática para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-mk.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 80px",
          background: "#0A1628",
          color: "white",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          width={380}
          height={380}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 62, lineHeight: 1.15 }}>
            Equipamiento FTTH e informática para empresas
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#48CAE4" }}>
            www.mksolutions.com.ar
          </div>
        </div>
      </div>
    ),
    size
  );
}
