import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 30% 25%, rgba(199, 155, 97, 0.5), transparent 45%), linear-gradient(135deg, #050505 0%, #111111 100%)",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            border: "4px solid rgba(255,255,255,0.14)",
            borderRadius: "96px",
            color: "#f7efe5",
            display: "flex",
            fontSize: 190,
            fontWeight: 700,
            height: 360,
            justifyContent: "center",
            letterSpacing: "-0.14em",
            width: 360,
          }}
        >
          BT
        </div>
      </div>
    ),
    size,
  );
}
