import { ogSize, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${site.name}: planners for university students`;

export default function Image() {
  return renderOgImage({
    eyebrow: "PLANNERS AND PRINTABLES",
    title: site.name,
    subtitle: "for the semester you actually have",
  });
}
