"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useReaderProgress } from "@/hooks/useReaderProgress";
import type { Lang } from "@/lib/format";
import { ThemeToggle } from "./ThemeToggle";
import { TocList } from "./TocList";

export function SiteHeader({ lang }: { lang: Lang }) {
  const router = useRouter();
  const pathname = usePathname();
  const { active, progress } = useReaderProgress();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isFa = lang === "fa";
  const homeHref =
    (isFa ? pathname === "/" : pathname === "/en")
      ? "#intro"
      : isFa
        ? "/#intro"
        : "/en#intro";

  const copy = {
    brand: isFa ? "توکن چیه؟" : "What’s a Token?",
    brandSub: isFa ? "راهنمای تعاملی LLM" : "Interactive LLM guide",
    brandMark: isFa ? "ت" : "T",
    brandAria: isFa
      ? "توکن چیه؟ — بازگشت به ابتدا"
      : "What’s a Token? — back to top",
    toc: isFa ? "فهرست" : "Contents",
    openToc: isFa ? "باز کردن فهرست بخش ها" : "Open section list",
    closeToc: isFa ? "بستن فهرست" : "Close section list",
    tocTitle: isFa ? "فهرست بخش ها" : "Contents",
    sectionsAria: isFa ? "بخش ها" : "Sections",
    switchLabel: isFa ? "EN" : "فا",
    switchLang: isFa ? "en" : "fa",
    switchAria: isFa ? "تغییر زبان به انگلیسی" : "Switch language to Persian",
    switchTitle: isFa ? "Switch to English" : "نمایش نسخهٔ فارسی",
  };

  const switchHref = isFa ? "/en" : "/";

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
          href={homeHref}
          className="group flex items-center gap-2.5"
          aria-label={copy.brandAria}
        >
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-lg bg-accent text-sm font-extrabold text-on-accent shadow-sm transition-transform group-hover:-rotate-6"
          >
            {copy.brandMark}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[0.95rem] font-extrabold tracking-tight text-ink">
              {copy.brand}
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-medium text-muted sm:block">
              {copy.brandSub}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={copy.openToc}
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
            {copy.toc}
          </button>
          <a
            href={switchHref}
            hrefLang={copy.switchLang}
            lang={copy.switchLang}
            aria-label={copy.switchAria}
            title={copy.switchTitle}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              if (window.location.hash) {
                event.preventDefault();
                router.push(`${switchHref}${window.location.hash}`);
              }
            }}
            className="flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface px-2.5 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {copy.switchLabel}
          </a>
          <ThemeToggle lang={lang} />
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
            aria-label={copy.closeToc}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.tocTitle}
            className="absolute inset-y-0 end-0 flex w-80 max-w-[86vw] flex-col border-s border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="text-sm font-extrabold text-ink">
                {copy.tocTitle}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.closeToc}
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
            <nav className="flex-1 overflow-y-auto p-3" aria-label={copy.sectionsAria}>
              <TocList
                active={active}
                variant="drawer"
                lang={lang}
                onNavigate={() => setOpen(false)}
              />
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
