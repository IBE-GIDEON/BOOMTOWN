"use client";

import { useEffect, useRef, useState } from "react";

type StatCardProps = {
  label: string;
  value: string;
  note?: string;
  suffix?: string;
  emphasis?: boolean;
  className?: string;
};

export function StatCard({
  label,
  value,
  note,
  suffix,
  emphasis = false,
  className,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLElement>(null);
  const targetValue = parseFloat(value.replace(/[^0-9.]/g, ""));
  const hasDecimals = value.includes(".");
  const suffixValue = value.replace(/[0-9.]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const end = targetValue;
          if (isNaN(end)) {
            setDisplayValue(value);
            return;
          }
          const duration = 1500;
          const incrementTime = 30;
          const totalSteps = Math.ceil(duration / incrementTime);
          const stepValue = end / totalSteps;

          const timer = setInterval(() => {
            start += stepValue;
            if (start >= end) {
              clearInterval(timer);
              setDisplayValue(end + suffixValue);
            } else {
              setDisplayValue(
                hasDecimals ? start.toFixed(1) + suffixValue : Math.floor(start).toString() + suffixValue
              );
            }
          }, incrementTime);

          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [targetValue, suffixValue, hasDecimals, value]);

  return (
    <article
      ref={ref}
      className={`card-hover rounded-sm border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md ${className ?? ""}`}
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </p>
      <p
        className={`mt-4 font-semibold tracking-[-0.04em] ${
          emphasis ? "text-5xl" : "text-lg"
        } text-white`}
      >
        {emphasis ? (
          <>
            <span className="text-[var(--color-accent)] font-display" style={{ fontFamily: 'var(--font-display)' }}>{displayValue}</span>
            {suffix ? <span className="text-2xl text-[var(--color-muted)] ml-1">{suffix}</span> : null}
          </>
        ) : (
          value
        )}
      </p>
      {note ? (
        <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{note}</p>
      ) : null}
    </article>
  );
}
