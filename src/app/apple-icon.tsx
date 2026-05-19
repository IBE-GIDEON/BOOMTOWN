import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 30% 25%, rgba(199, 155, 97, 0.45), transparent 45%), linear-gradient(135deg, #050505 0%, #111111 100%)",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            border: "2px solid rgba(255,255,255,0.14)",
            borderRadius: "32px",
            color: "#f7efe5",
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            height: 126,
            justifyContent: "center",
            letterSpacing: "-0.12em",
            width: 126,
          }}
        >
          BT
        </div>
      </div>
    ),
    size,
  );
}
