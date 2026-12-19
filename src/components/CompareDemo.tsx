"use client";

import { useState } from "react";
import { COMPARE_PAIRS } from "@/lib/content";
import {
  formatDecimal,
  formatNumber,
  type Lang,
} from "@/lib/format";
import { useNearViewport, useRealTokenizer } from "@/lib/useRealTokenizer";
import { TokenChips } from "./TokenChips";

export function CompareDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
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
    summary = isFa
      ? "توکنایزر واقعی داره آماده می‌شه…"
      : "Getting the real tokenizer ready…";
  } else if (faCount > enCount) {
    const ratio = formatDecimal(faCount / enCount, lang, 1);
    summary = isFa
      ? `تو این مثال، نسخهٔ فارسی تقریباً ${ratio} برابر نسخهٔ انگلیسی توکن مصرف کرده — با این که همون معنا رو می‌رسونه.`
      : `In this example, the Persian version uses roughly ${ratio}× as many tokens as the English one — even though it says the same thing.`;
  } else if (enCount > faCount) {
    const ratio = formatDecimal(enCount / faCount, lang, 1);
    summary = isFa
      ? `تو این مثال، نسخهٔ انگلیسی تقریباً ${ratio} برابر نسخهٔ فارسی توکن مصرف کرده.`
      : `In this example, the English version uses roughly ${ratio}× as many tokens as the Persian one.`;
  } else {
    summary = isFa
      ? "تو این مثال، تعداد توکن دو زبون تقریباً برابره."
      : "In this example, both languages use about the same number of tokens.";
  }

  return (
    <div
      ref={ref}
      className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6"
      aria-busy={isLoading}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.9rem] font-semibold text-ink">
          {isFa ? "مقایسهٔ فارسی و انگلیسی" : "Persian vs. English"}
        </p>
        {status === "ready" && (
          <span className="text-[0.7rem] text-muted">
            {isFa
              ? "o200k_base · توکنایزر واقعی"
              : "o200k_base · real tokenizer"}
          </span>
        )}
      </div>
      <p className="mt-2 text-[0.88rem] leading-loose text-muted">
        {isFa
          ? "همون جمله رو به دو زبون ببین — چون سهم فارسی تو دادهٔ آموزش توکنایزر کمتره، معمولاً به توکن‌های بیشتری تقسیم می‌شه."
          : "See the same sentence in both languages — since Persian has a smaller share of the tokenizer’s training data, it usually gets split into more tokens."}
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
                ? "border-accent bg-accent text-on-accent"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            {isFa
              ? `مثال ${formatNumber(index + 1, lang)}`
              : `Example ${formatNumber(index + 1, lang)}`}
          </button>
        ))}
      </div>

      {status === "fallback" && (
        <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-[0.78rem] leading-loose text-accent">
          {isFa
            ? "توکنایزر واقعی لود نشد؛ برای همین فعلاً تقسیم‌بندی تقریبی رو می‌بینی."
            : "The real tokenizer didn’t load, so you’re seeing an approximate split for now."}
        </p>
      )}

      <div className="mt-4">
        <p className="mb-1.5 text-[0.8rem] text-muted">
          {isFa ? "فارسی" : "Persian"}
        </p>
        <div className="flex min-h-10 flex-wrap items-center gap-1.5">
          {isLoading ? (
            <span className="text-sm text-muted">
              {isFa ? "در حال آماده‌سازی…" : "Getting ready…"}
            </span>
          ) : (
            <TokenChips tokens={faTokens ?? []} showIds={false} lang={lang} />
          )}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {isLoading ? "…" : formatNumber(faCount, lang)}
            </span>
            <span className="text-[0.7rem] text-muted">
              {isFa ? "توکن" : "tokens"}
            </span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {formatNumber(Array.from(pair.fa).length, lang)}
            </span>
            <span className="text-[0.7rem] text-muted">
              {isFa ? "کاراکتر" : "characters"}
            </span>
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
            <span className="text-sm text-muted">
              {isFa ? "در حال آماده‌سازی…" : "Getting ready…"}
            </span>
          ) : (
            <TokenChips tokens={enTokens ?? []} showIds={false} lang={lang} />
          )}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {isLoading ? "…" : formatNumber(enCount, lang)}
            </span>
            <span className="text-[0.7rem] text-muted">
              {isFa ? "توکن" : "tokens"}
            </span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {formatNumber(Array.from(pair.en).length, lang)}
            </span>
            <span className="text-[0.7rem] text-muted">
              {isFa ? "کاراکتر" : "characters"}
            </span>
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
