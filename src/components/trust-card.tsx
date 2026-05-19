type TrustCardProps = {
  title: string;
  body: string;
  className?: string;
};

export function TrustCard({ title, body, className }: TrustCardProps) {
  return (
    <article
      className={`card-hover rounded-sm border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md ${className ?? ""}`}
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
        Trust signal
      </p>
      <h3 className="mt-4 text-3xl text-white" style={{ fontFamily: 'var(--font-display)' }}>
        {title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{body}</p>
    </article>
  );
}
