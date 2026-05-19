type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  compact?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  compact = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={`scroll-reveal ${className ?? ""}`}>
      <p className="section-label">{eyebrow}</p>
      <h2
        className={`mt-5 font-normal tracking-[-0.03em] text-white ${
          compact ? "text-4xl sm:text-5xl" : "max-w-3xl text-5xl sm:text-6xl"
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-5 text-sm leading-7 text-[var(--color-muted)] sm:text-base ${
            compact ? "max-w-2xl" : "max-w-xl"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
