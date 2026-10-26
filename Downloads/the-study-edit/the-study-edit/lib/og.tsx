import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets", "og", file));

const colors = { cream: "#F8F2EA", blush: "#F6E9E6", rose: "#A9536A", burgundy: "#6E2639", ink: "#3B2325" };

type Options = { title: string; subtitle: string; eyebrow: string; imagePath?: string };

/** Brand-styled social card. If imagePath points to a jpg/png in /public, it's shown on the right. */
export async function renderOgImage({ title, subtitle, eyebrow, imagePath }: Options) {
  const [serif, serifItalic, sans] = await Promise.all([
    font("cormorant-garamond-latin-600-normal.woff"),
    font("cormorant-garamond-latin-500-italic.woff"),
    font("dm-sans-latin-500-normal.woff"),
  ]);

  let image: string | null = null;
  if (imagePath && /\.(jpe?g|png)$/i.test(imagePath)) {
    try {
      const data = await fs.readFile(path.join(process.cwd(), "public", imagePath));
      image = `data:image/${imagePath.toLowerCase().endsWith(".png") ? "png" : "jpeg"};base64,${data.toString("base64")}`;
    } catch {
      image = null; // file not added yet
    }
  }

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: colors.cream, color: colors.ink, padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: image ? 48 : 0 }}>
          <div style={{ fontFamily: "DM Sans", fontSize: 22, letterSpacing: 5, color: colors.burgundy }}>{eyebrow}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Cormorant", fontSize: image ? 80 : 120, lineHeight: 1, letterSpacing: 2 }}>{title}</div>
            <div style={{ fontFamily: "Cormorant Italic", fontSize: image ? 38 : 44, color: colors.rose, marginTop: 16 }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", width: 120, height: 4, background: colors.burgundy }} />
        </div>
        {image && (
          <div style={{ display: "flex", width: 400, height: "100%", background: colors.blush, borderRadius: 28, alignItems: "center", justifyContent: "center", padding: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={image} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          </div>
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Cormorant", data: serif, weight: 600, style: "normal" },
        { name: "Cormorant Italic", data: serifItalic, weight: 500, style: "italic" },
        { name: "DM Sans", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
