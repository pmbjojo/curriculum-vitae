import { ImageResponse } from "next/og";

import { resume } from "@/data";
import { ogColors, ogFonts } from "@/lib/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default async function Icon() {
  const fonts = await ogFonts();
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: ogColors.signal,
        color: ogColors.primaryForeground,
        fontFamily: '"IBM Plex Mono"',
        fontSize: 17,
        letterSpacing: -1,
      }}
    >
      {resume.firstName[0]}
      {resume.lastName[0]}
    </div>,
    {
      ...size,
      fonts: fonts.filter((f) => f.name === "IBM Plex Mono"),
    },
  );
}
