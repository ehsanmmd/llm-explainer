"use client";

import { useState } from "react";
import { TOKENIZER_PRESETS } from "@/lib/content";
import {
  formatDecimal,
  formatNumber,
  type Lang,
} from "@/lib/format";
import { useNearViewport, useRealTokenizer } from "@/lib/useRealTokenizer";
import { TokenChips } from "./TokenChips";

export function TokenizerDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const presets = TOKENIZER_PRESETS[lang];
  const [text, setText] = useState<string>(presets[0].text);
  const [showIds, setShowIds] = useState(true);
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const { tokens, status } = useRealTokenizer(text, near);

  const isLoading = tokens === null;
  const tokenCount = tokens?.length ?? 0;
  const charCount = Array.from(text).length;
  const ratio = tokenCount > 0 ? charCount / tokenCount : null;
  const hasPartial = tokens?.some((token) => token.text === "") ?? false;

  return (
    <div ref={ref}>
      <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="tokenizer-input"
            className="block text-[0.9rem] font-semibold text-ink"
          >
            {isFa ? "متن خودت رو اینجا بنویس" : "Type your own text here"}
          </label>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[0.68rem] font-bold text-accent">
            {isFa ? "توکنایزر واقعی · o200k_base" : "Real tokenizer · o200k_base"}
          </span>
        </div>
        <textarea
          id="tokenizer-input"
          dir="auto"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={
            isFa
              ? "مثلاً: سلام، این یک متن آزمایشی برای یادگیری توکن هاست!"
              : "e.g. Tokenization is how language models read text."
          }
          className="mt-2 min-h-24 w-full resize-y rounded-xl border border-border bg-bg px-3.5 py-3 text-base leading-loose text-ink placeholder:text-muted/70"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((preset) => (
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
                ? "border-accent bg-accent text-on-accent"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            {isFa
              ? showIds
                ? "مخفی کردن IDها"
                : "نمایش IDها"
              : showIds
                ? "Hide IDs"
                : "Show IDs"}
          </button>
          <p className="text-[0.72rem] text-muted">
            {isFa
              ? "همه‌چیز تو مرورگر خودت انجام می‌شه؛ متنت جایی فرستاده نمی‌شه."
              : "Everything runs in your browser; your text isn’t sent anywhere."}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {formatNumber(charCount, lang)}
          </span>
          <span className="text-[0.72rem] text-muted">
            {isFa ? "کاراکتر" : "characters"}
          </span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {isLoading ? "…" : formatNumber(tokenCount, lang)}
          </span>
          <span className="text-[0.72rem] text-muted">
            {isFa ? "توکن" : "tokens"}
          </span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {ratio !== null ? formatDecimal(ratio, lang, 1) : "—"}
          </span>
          <span className="text-[0.72rem] text-muted">
            {isFa ? "کاراکتر به ازای هر توکن" : "characters per token"}
          </span>
        </div>
      </div>

      <div
        className="card-shadow mt-4 rounded-2xl border border-border bg-surface p-5 sm:p-6"
        aria-busy={isLoading}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.9rem] font-semibold text-ink">
            {isFa ? "نمایش توکن‌ها" : "Token view"}
          </p>
          {status === "ready" && (
            <span className="text-[0.7rem] text-muted">
              {isFa
                ? "o200k_base · توکنایزر واقعی"
                : "o200k_base · real tokenizer"}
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
              {isFa
                ? "توکنایزر واقعی داره آماده می‌شه…"
                : "Getting the real tokenizer ready…"}
            </span>
          ) : tokenCount === 0 ? (
            <span className="text-sm text-muted">
              {isFa
                ? "چیزی تایپ کن تا توکن‌ها اینجا نشون داده بشن…"
                : "Type something and the tokens will show up here…"}
            </span>
          ) : (
            <TokenChips tokens={tokens ?? []} showIds={showIds} lang={lang} />
          )}
        </div>
        {status === "fallback" && (
          <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-[0.78rem] leading-loose text-accent">
            {isFa
              ? "توکنایزر واقعی لود نشد؛ برای همین فعلاً تقسیم‌بندی تقریبی رو می‌بینی."
              : "The real tokenizer didn’t load, so you’re seeing an approximate split for now."}
          </p>
        )}
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          {isFa ? (
            <>
              فاصله با <span className="font-bold text-ink">·</span> نشون داده
              شده. هر رنگ فقط برای اینه که توکن‌های پشت سر هم از هم جدا دیده
              بشن، معنای خاصی نداره.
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
                  اگه زیر یه توکن{" "}
                  <span className="font-bold text-ink">…</span> دیدی، یعنی اون
                  توکن فقط بخشی از بایت‌های یه کاراکتر چندبایتیه (مثل ایموجی).
                </>
              )}
            </>
          ) : (
            <>
              Spaces are shown as <span className="font-bold text-ink">·</span>.
              The colors are just there to separate back-to-back tokens; they
              don’t mean anything specific.
              {showIds && status === "ready" && (
                <>
                  {" "}
                  The little number under each token is its ID — the address the
                  model uses to look up its embedding.
                </>
              )}
              {hasPartial && (
                <>
                  {" "}
                  If you see a{" "}
                  <span className="font-bold text-ink">…</span> under a token,
                  that token is only part of the bytes of a multi-byte character
                  (like an emoji).
                </>
              )}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
