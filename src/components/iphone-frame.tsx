import Image from "next/image";

type IphoneFrameProps = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
};

/**
 * Realistic iPhone 14 Pro frame using an accurate SVG shell.
 * Features the Dynamic Island, stainless-steel frame bevel,
 * side buttons, and correct corner radii.
 */
export function IphoneFrame({
  src,
  alt,
  eyebrow,
  title,
}: IphoneFrameProps) {
  return (
    <div className="phone-sway relative mx-auto aspect-[393/852] w-full max-w-[24rem]">
      {/* ── Side buttons ─────────────────────────────── */}
      {/* Silent switch */}
      <div className="absolute -left-[3px] top-[14.5%] hidden h-[3.2%] w-[3px] rounded-l-sm bg-[#3a3a3d] lg:block" />
      {/* Volume up */}
      <div className="absolute -left-[3px] top-[20%] hidden h-[6.2%] w-[3px] rounded-l-sm bg-[#3a3a3d] lg:block" />
      {/* Volume down */}
      <div className="absolute -left-[3px] top-[27.5%] hidden h-[6.2%] w-[3px] rounded-l-sm bg-[#3a3a3d] lg:block" />
      {/* Power */}
      <div className="absolute -right-[3px] top-[22%] hidden h-[8.5%] w-[3px] rounded-r-sm bg-[#3a3a3d] lg:block" />

      {/* ── iPhone 14 Pro SVG shell ──────────────────── */}
      <svg
        viewBox="0 0 393 852"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full drop-shadow-[0_30px_80px_rgba(0,0,0,0.58)]"
        aria-hidden="true"
      >
        <defs>
          {/* Stainless-steel frame gradient */}
          <linearGradient id="steelFrame" x1="0" y1="0" x2="393" y2="852" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7a7a80" />
            <stop offset="18%" stopColor="#2c2c30" />
            <stop offset="50%" stopColor="#1a1a1e" />
            <stop offset="82%" stopColor="#2c2c30" />
            <stop offset="100%" stopColor="#6e6e74" />
          </linearGradient>

          {/* Top-left highlight for bevel effect */}
          <linearGradient id="bevelHighlight" x1="0" y1="0" x2="0.5" y2="0.5">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* Screen clip */}
          <clipPath id="screenClip">
            <rect x="11" y="11" width="371" height="830" rx="46" />
          </clipPath>

          {/* Dynamic Island shape clip */}
          <clipPath id="diClip">
            <rect x="11" y="11" width="371" height="830" rx="46" />
          </clipPath>
        </defs>

        {/* Outer steel frame */}
        <rect
          x="1"
          y="1"
          width="391"
          height="850"
          rx="55"
          fill="url(#steelFrame)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Inner bezel — dark gap between frame and glass */}
        <rect x="5" y="5" width="383" height="842" rx="52" fill="#0a0a0a" />

        {/* Glass panel / screen area */}
        <rect x="11" y="11" width="371" height="830" rx="46" fill="#050505" />

        {/* Subtle bevel highlight */}
        <rect
          x="1"
          y="1"
          width="391"
          height="850"
          rx="55"
          fill="url(#bevelHighlight)"
          opacity="0.12"
        />

        {/* ── Dynamic Island ──────────────────────────── */}
        <rect x="142" y="18" width="109" height="33" rx="16.5" fill="#0a0a0a" />
        {/* Subtle outline to make the Dynamic Island pop */}
        <rect
          x="142"
          y="18"
          width="109"
          height="33"
          rx="16.5"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.5"
        />
      </svg>

      {/* ── Screen content ───────────────────────────── */}
      <div
        className="absolute overflow-hidden bg-black"
        style={{
          left: "2.8%",
          top: "1.3%",
          width: "94.4%",
          height: "97.4%",
          borderRadius: "11.7%/5.4%",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 24rem, 78vw"
          className="object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.04),rgba(5,5,5,0.68))]" />

        {/* ── Dynamic Island (rendered on top of screen) ── */}
        <div
          className="di-pulse absolute left-1/2 -translate-x-1/2"
          style={{ top: "1.2%", width: "30%", height: "3.8%" }}
        >
          {/* Main pill */}
          <div className="relative h-full w-full rounded-full bg-[#0a0a0a]">
            {/* Subtle border glow */}
            <div className="absolute inset-0 rounded-full ring-[0.5px] ring-white/[0.08]" />
            {/* Inner sensor dot (front camera) */}
            <div
              className="absolute right-[14%] top-1/2 -translate-y-1/2 rounded-full bg-[#1a1a1e]"
              style={{ width: "22%", height: "56%" }}
            >
              {/* Lens highlight */}
              <div className="absolute inset-[18%] rounded-full bg-[#2a2a32]" />
              {/* Tiny specular */}
              <div
                className="absolute rounded-full bg-[#454550]"
                style={{
                  width: "20%",
                  height: "20%",
                  top: "24%",
                  right: "26%",
                }}
              />
            </div>
          </div>
        </div>

        {/* Badges at top (below Dynamic Island) */}
        <div className="absolute inset-x-4 flex items-center justify-between gap-3" style={{ top: "6.8%" }}>
          <span className="rounded-full border border-white/10 bg-black/45 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-white backdrop-blur-sm">
            Installable PWA
          </span>
          <span className="rounded-full border border-white/10 bg-black/45 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[var(--color-muted)] backdrop-blur-sm">
            WhatsApp + Map
          </span>
        </div>

        {/* Bottom card */}
        <div className="absolute inset-x-4 bottom-4 rounded-[1.6rem] border border-white/10 bg-black/55 p-5 backdrop-blur-md">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-[15rem] text-2xl font-semibold leading-[1.05] text-white">
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
}
