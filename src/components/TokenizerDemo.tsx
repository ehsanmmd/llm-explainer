"use client";

import { useState } from "react";
import { TOKENIZER_PRESETS } from "@/lib/content";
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

export function TokenizerDemo() {
  const [text, setText] = useState<string>(TOKENIZER_PRESETS[0].text);
  const [showIds, setShowIds] = useState(true);
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const { tokens, status } = useRealTokenizer(text, near);

  const isLoading = tokens === null;
  const tokenCount = tokens?.length ?? 0;
  const charCount = Array.from(text).length;
  const ratio = tokenCount > 0 ? (charCount / tokenCount).toFixed(1) : null;
  const hasPartial = tokens?.some((token) => token.text === "") ?? false;

  return (
    <div ref={ref}>
      <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="tokenizer-input"
            className="block text-[0.9rem] font-semibold text-ink"
          >
            متن خودت رو اینجا بنویس
          </label>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[0.68rem] font-bold text-accent">
            توکنایزر واقعی · o200k_base
          </span>
        </div>
        <textarea
          id="tokenizer-input"
          dir="auto"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="مثلاً: سلام، این یک متن آزمایشی برای یادگیری توکن هاست!"
          className="mt-2 min-h-24 w-full resize-y rounded-xl border border-border bg-bg px-3.5 py-3 text-base leading-loose text-ink placeholder:text-muted/70"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {TOKENIZER_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setText(preset.text)}
              className="cursor-pointer rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs text-ink transition-colors hover:border-accent"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowIds((prev) => !prev)}
            aria-pressed={showIds}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              showIds
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            {showIds ? "مخفی کردن IDها" : "نمایش IDها"}
          </button>
          <p className="text-[0.72rem] text-muted">
            همه‌چیز تو مرورگر خودت انجام می‌شه؛ متنت جایی فرستاده نمی‌شه.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {toFa(charCount)}
          </span>
          <span className="text-[0.72rem] text-muted">کاراکتر</span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {isLoading ? "…" : toFa(tokenCount)}
          </span>
          <span className="text-[0.72rem] text-muted">توکن</span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {ratio ? toFa(ratio) : "—"}
          </span>
          <span className="text-[0.72rem] text-muted">
            کاراکتر به ازای هر توکن
          </span>
        </div>
      </div>

      <div
        className="card-shadow mt-4 rounded-2xl border border-border bg-surface p-5 sm:p-6"
        aria-busy={isLoading}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.9rem] font-semibold text-ink">
            نمایش توکن‌ها
          </p>
          {status === "ready" && (
            <span className="text-[0.7rem] text-muted">
              o200k_base · توکنایزر واقعی
            </span>
          )}
        </div>
        <div
          dir="auto"
          aria-live="polite"
          className="flex min-h-14 flex-wrap items-center gap-1.5 leading-loose"
        >
          {isLoading ? (
            <span
              role="status"
              className="flex items-center gap-2 text-sm text-muted"
            >
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-border border-t-accent"
              />
              توکنایزر واقعی داره آماده می‌شه…
            </span>
          ) : tokenCount === 0 ? (
            <span className="text-sm text-muted">
              چیزی تایپ کن تا توکن‌ها اینجا نشون داده بشن…
            </span>
          ) : (
            <TokenChips tokens={tokens ?? []} showIds={showIds} />
          )}
        </div>
        {status === "fallback" && (
          <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-[0.78rem] leading-loose text-accent">
            توکنایزر واقعی لود نشد؛ برای همین فعلاً تقسیم‌بندی تقریبی رو
            می‌بینی.
          </p>
        )}
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          فاصله با <span className="font-bold text-ink">·</span> نشون داده
          شده. هر رنگ فقط برای اینه که توکن‌های پشت سر هم از هم جدا دیده بشن،
          معنای خاصی نداره.
          {showIds && status === "ready" && (
            <>
              {" "}
              عدد کوچیک زیر هر توکن، ID اون توکنه — همون آدرسی که مدل برای
              پیدا کردن embedding استفاده می‌کنه.
            </>
          )}
          {hasPartial && (
            <>
              {" "}
              اگه زیر یه توکن <span className="font-bold text-ink">…</span>{" "}
              دیدی، یعنی اون توکن فقط بخشی از بایت‌های یه کاراکتر چندبایتیه
              (مثل ایموجی).
            </>
          )}
        </p>
      </div>
    </div>
  );
}
