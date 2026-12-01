import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    // oxlint-disable-next-line nextjs/no-img-element -- next/image cannot render inside ImageResponse
    <img
      src={`https://joshua-jourdam.vercel.app/profile.jpg`}
      alt="Profile"
      style={{ objectFit: "cover", borderRadius: "25%" }}
      width={size.width}
      height={size.height}
    />,
    {
      ...size,
    },
  );
}
