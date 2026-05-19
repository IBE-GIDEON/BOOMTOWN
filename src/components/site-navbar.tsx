"use client";

import { useEffect, useState } from "react";

import { InstallPrompt } from "@/components/install-prompt";

type NavItem = {
  label: string;
  href: string;
};

type SiteNavbarProps = {
  items: NavItem[];
};

export function SiteNavbar({ items }: SiteNavbarProps) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/8 bg-black/72 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#overview" className="flex items-center gap-3">
            <span>
              <span className="block text-xl font-semibold tracking-[-0.02em] text-white">
                BoomTown
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-12 text-sm text-[var(--color-muted)] md:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <InstallPrompt />
            <a
              href="#reserve"
              className="btn-shine hidden rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#101010] transition hover:bg-[var(--color-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] md:inline-flex"
            >
              Book now
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[1rem] border border-white/10 bg-white/[0.03] text-white transition hover:border-white/18 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] md:hidden"
            >
              <span className="sr-only">{open ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-px w-5 bg-current transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
                />
                <span
                  className={`block h-px w-5 bg-current transition ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-px w-5 bg-current transition ${open ? "translate-y-[-7px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!open}
        onClick={() => closeMenu()}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-md transition ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <div
          id="mobile-site-menu"
          onClick={(event) => event.stopPropagation()}
          className={`absolute inset-x-4 top-20 rounded-[1.8rem] border border-white/10 bg-[#0b0b0d] p-5 shadow-[0_32px_80px_rgba(0,0,0,0.5)] transition ${open ? "translate-y-0" : "-translate-y-6"}`}
        >
          <div className="space-y-2">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => closeMenu()}
                className="block rounded-[1rem] border border-white/8 px-4 py-4 text-sm font-medium text-white transition hover:bg-white/[0.04]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 grid gap-3">
            <a
              href="#reserve"
              onClick={() => closeMenu()}
              className="btn-shine inline-flex items-center justify-center rounded-2xl bg-[var(--color-cream)] px-5 py-4 text-sm font-semibold text-[#101010]"
            >
              Reserve a table
            </a>
            <a
              href="tel:+2348094000060"
              onClick={() => closeMenu()}
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-semibold text-white"
            >
              Call now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
