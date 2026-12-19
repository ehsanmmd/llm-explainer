"use client";

import { useState } from "react";
import { COMPARE_PAIRS } from "@/lib/content";
import { useNearViewport, useRealTokenizer } from "@/lib/useRealTokenizer";
import { TokenChips } from "./TokenChips";

const PERSIAN_DIGITS = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
] as const;

function toFa(value: string | number) {
  return String(value).replace(
    /\d/g,
    (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit,
  );
}

export function CompareDemo() {
  const [pairIndex, setPairIndex] = useState(0);
  const pair = COMPARE_PAIRS[pairIndex];
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const { tokens: faTokens, status } = useRealTokenizer(pair.fa, near);
  const { tokens: enTokens } = useRealTokenizer(pair.en, near);

  const isLoading = faTokens === null || enTokens === null;
  const faCount = faTokens?.length ?? 0;
  const enCount = enTokens?.length ?? 0;

  let summary: string;
  if (isLoading) {
    summary = "توکنایزر واقعی داره آماده می‌شه…";
  } else if (faCount > enCount) {
    summary = `تو این مثال، نسخهٔ فارسی تقریباً ${toFa((faCount / enCount).toFixed(1))} برابر نسخهٔ انگلیسی توکن مصرف کرده — با این که همون معنا رو می‌رسونه.`;
  } else if (enCount > faCount) {
    summary = `تو این مثال، نسخهٔ انگلیسی تقریباً ${toFa((enCount / faCount).toFixed(1))} برابر نسخهٔ فارسی توکن مصرف کرده.`;
  } else {
    summary = "تو این مثال، تعداد توکن دو زبون تقریباً برابره.";
  }

  return (
    <div
      ref={ref}
      className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6"
      aria-busy={isLoading}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.9rem] font-semibold text-ink">
          مقایسهٔ فارسی و انگلیسی
        </p>
        {status === "ready" && (
          <span className="text-[0.7rem] text-muted">
            o200k_base · توکنایزر واقعی
          </span>
        )}
      </div>
      <p className="mt-2 text-[0.88rem] leading-loose text-muted">
        همون جمله رو به دو زبون ببین — چون سهم فارسی تو دادهٔ آموزش توکنایزر
        کمتره، معمولاً به توکن‌های بیشتری تقسیم می‌شه.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {COMPARE_PAIRS.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setPairIndex(index)}
            aria-pressed={pairIndex === index}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              pairIndex === index
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            مثال {toFa(index + 1)}
          </button>
        ))}
      </div>

      {status === "fallback" && (
        <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-[0.78rem] leading-loose text-accent">
          توکنایزر واقعی لود نشد؛ برای همین فعلاً تقسیم‌بندی تقریبی رو
          می‌بینی.
        </p>
      )}

      <div className="mt-4">
        <p className="mb-1.5 text-[0.8rem] text-muted">فارسی</p>
        <div className="flex min-h-10 flex-wrap items-center gap-1.5">
          {isLoading ? (
            <span className="text-sm text-muted">در حال آماده‌سازی…</span>
          ) : (
            <TokenChips tokens={faTokens ?? []} showIds={false} />
          )}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {isLoading ? "…" : toFa(faCount)}
            </span>
            <span className="text-[0.7rem] text-muted">توکن</span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {toFa(pair.fa.length)}
            </span>
            <span className="text-[0.7rem] text-muted">کاراکتر</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-1.5 text-[0.8rem] text-muted">English</p>
        <div
          dir="ltr"
          className="flex min-h-10 flex-wrap items-center justify-start gap-1.5"
        >
          {isLoading ? (
            <span className="text-sm text-muted">Loading…</span>
          ) : (
            <TokenChips tokens={enTokens ?? []} showIds={false} />
          )}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {isLoading ? "…" : toFa(enCount)}
            </span>
            <span className="text-[0.7rem] text-muted">توکن</span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {toFa(pair.en.length)}
            </span>
            <span className="text-[0.7rem] text-muted">کاراکتر</span>
          </div>
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-4 rounded-xl border border-dashed border-border bg-surface-2 px-3.5 py-3 text-[0.86rem] leading-loose text-muted"
      >
        {summary}
      </p>
    </div>
  );
}
