type FeatureCardProps = {
  index: string;
  title: string;
  body: string;
  className?: string;
};

export function FeatureCard({
  index,
  title,
  body,
  className,
}: FeatureCardProps) {
  return (
    <article
      className={`card-hover relative overflow-hidden rounded-sm border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.04] ${className ?? ""}`}
    >
      <div className="absolute -right-6 -top-10 pointer-events-none select-none text-[8rem] font-bold leading-none tracking-tighter text-white/[0.03]" style={{ fontFamily: 'var(--font-display)' }}>
        {index}
      </div>
      <div className="relative z-10">
        <h3 className="text-3xl text-white" style={{ fontFamily: 'var(--font-display)' }}>
          {title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
          {body}
        </p>
      </div>
    </article>
  );
}
