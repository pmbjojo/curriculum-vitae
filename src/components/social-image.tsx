import { ImageResponse } from "next/og";

import { resume } from "@/data";
import { ogColors, ogFonts, ogProfilePhoto } from "@/lib/og";

export const alt = "Curriculum Vitae";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const [fonts, photo] = await Promise.all([ogFonts(), ogProfilePhoto()]);
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 80px 16px",
        backgroundColor: ogColors.background,
        color: ogColors.foreground,
        fontFamily: '"IBM Plex Sans"',
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontFamily: '"IBM Plex Mono"',
            fontSize: 24,
            color: ogColors.mutedForeground,
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          {"// Curriculum Vitae"}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: -2,
            marginTop: 24,
          }}
        >
          <span>{resume.firstName}</span>
          <span>{resume.lastName}</span>
        </div>
        <div style={{ fontSize: 40, marginTop: 24 }}>{resume.title}</div>
        <div
          style={{
            fontFamily: '"IBM Plex Mono"',
            fontSize: 24,
            color: ogColors.mutedForeground,
            marginTop: 32,
            paddingTop: 24,
            borderTop: `1px solid ${ogColors.border}`,
          }}
        >
          {resume.keywords.join(" · ")}
        </div>
      </div>
      {/* oxlint-disable-next-line nextjs/no-img-element -- next/image cannot render inside ImageResponse */}
      <img
        src={photo}
        alt="Profile"
        width={360}
        height={360}
        style={{ objectFit: "cover", border: `1px solid ${ogColors.border}` }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 16,
          backgroundColor: ogColors.signal,
        }}
      />
    </div>,
    {
      ...size,
      fonts: [...fonts],
    },
  );
}
