import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#174C3C",
          borderRadius: "16px",
          color: "#F5D98A",
          fontSize: "34px",
          fontWeight: 800,
          fontFamily: "sans-serif",
          border: "3px solid #E69A52",
        }}
      >
        G
      </div>
    ),
    {
      ...size,
    }
  );
}
