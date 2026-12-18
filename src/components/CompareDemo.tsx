"use client";

import { useMemo, useState } from "react";
import { COMPARE_PAIRS } from "@/lib/content";
import {
  approximateTokenize,
  countVisibleTokens,
  TOKEN_COLORS,
} from "@/lib/tokenizer";

function TokenChips({ tokens }: { tokens: string[] }) {
  const visible = tokens
    .filter((token) => !/^\s+$/.test(token))
    .map((token, index) => ({
      token,
      index,
      color: TOKEN_COLORS[index % TOKEN_COLORS.length],
    }));

  return (
    <>
      {visible.map(({ token, index, color }) => (
        <span
          key={`${index}-${token}`}
          className="token-chip"
          style={{ background: `var(--${color})` }}
        >
          {token}
        </span>
      ))}
    </>
  );
}

export function CompareDemo() {
  const [pairIndex, setPairIndex] = useState(0);
  const pair = COMPARE_PAIRS[pairIndex];

  const faTokens = useMemo(() => approximateTokenize(pair.fa), [pair.fa]);
  const enTokens = useMemo(() => approximateTokenize(pair.en), [pair.en]);
  const faCount = countVisibleTokens(faTokens);
  const enCount = countVisibleTokens(enTokens);

  let summary: string;
  if (faCount > enCount) {
    summary = `تو این مثال، نسخهٔ فارسی تقریباً ${(faCount / enCount).toFixed(1)} برابر نسخهٔ انگلیسی توکن مصرف کرده — با این که همون معنا رو می‌رسونه.`;
  } else if (enCount > faCount) {
    summary = `تو این مثال، نسخهٔ انگلیسی تقریباً ${(enCount / faCount).toFixed(1)} برابر نسخهٔ فارسی توکن مصرف کرده.`;
  } else {
    summary = "تو این مثال، تعداد توکن دو زبون تقریباً برابره.";
  }

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        مقایسهٔ فارسی و انگلیسی
      </p>
      <p className="mt-2 text-[0.88rem] leading-loose text-muted">
        همون جمله رو به دو زبون ببین — معمولاً فارسی چون سهمش تو دادهٔ آموزش
        توکنایزر کمتره، به توکن‌های بیشتری تقسیم می‌شه.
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
            مثال {index + 1}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <p className="mb-1.5 text-[0.8rem] text-muted">فارسی</p>
        <div className="flex min-h-10 flex-wrap items-center gap-1.5">
          <TokenChips tokens={faTokens} />
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {faCount}
            </span>
            <span className="text-[0.7rem] text-muted">توکن</span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {pair.fa.length}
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
          <TokenChips tokens={enTokens} />
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {enCount}
            </span>
            <span className="text-[0.7rem] text-muted">توکن</span>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-center">
            <span className="block text-lg font-extrabold text-accent">
              {pair.en.length}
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
