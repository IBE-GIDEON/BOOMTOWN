"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center rounded-sm bg-[var(--color-cream)] px-6 py-4 text-sm font-semibold tracking-wide text-[#0a0a0a] transition-all hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
    >
      {pending ? "Preparing WhatsApp..." : "Send reservation request"}
    </button>
  );
}
