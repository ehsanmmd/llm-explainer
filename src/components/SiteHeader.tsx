"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/content";
import { useReaderProgress } from "@/hooks/useReaderProgress";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const { active, progress } = useReaderProgress();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#intro"
          className="group flex items-center gap-2.5"
          aria-label="توکن چیه؟ — بازگشت به ابتدا"
        >
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-lg bg-accent text-sm font-extrabold text-white shadow-sm transition-transform group-hover:-rotate-6"
          >
            ت
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[0.95rem] font-extrabold tracking-tight text-ink">
              توکن چیه؟
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-medium text-muted sm:block">
              راهنمای تعاملی LLM
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن فهرست بخش‌ها"
            aria-expanded={open}
            aria-controls="mobile-toc"
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent xl:hidden"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-4"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            فهرست
          </button>
          <ThemeToggle />
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-transparent"
        >
          <div
            className="h-full bg-accent transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 xl:hidden" id="mobile-toc">
          <button
            type="button"
            aria-label="بستن فهرست"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="فهرست بخش‌ها"
            className="absolute inset-y-0 end-0 flex w-80 max-w-[86vw] flex-col border-s border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="text-sm font-extrabold text-ink">
                فهرست بخش‌ها
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن فهرست"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="size-4"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3" aria-label="بخش‌ها">
              <ul className="flex flex-col gap-0.5">
                {SECTIONS.map((section) => {
                  const isActive = section.id === active;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-lg border-s-2 px-3 py-2 text-[0.82rem] leading-6 transition-colors ${
                          isActive
                            ? "border-s-accent bg-accent-soft/60 font-bold text-accent"
                            : "border-s-transparent text-muted hover:bg-surface-2 hover:text-ink"
                        }`}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
