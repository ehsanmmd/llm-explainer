"use client";

import { useMemo, useState } from "react";
import { TOKENIZER_PRESETS } from "@/lib/content";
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

export function TokenizerDemo() {
  const [text, setText] = useState<string>(TOKENIZER_PRESETS[0].text);
  const tokens = useMemo(() => approximateTokenize(text), [text]);
  const tokenCount = countVisibleTokens(tokens);
  const ratio = tokenCount ? (text.length / tokenCount).toFixed(1) : "—";

  return (
    <>
      <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <label
          htmlFor="tokenizer-input"
          className="mb-2 block text-[0.9rem] font-semibold text-ink"
        >
          متن خودت رو اینجا بنویس
        </label>
        <textarea
          id="tokenizer-input"
          dir="auto"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="مثلاً: سلام، این یک متن آزمایشی برای یادگیری توکن هاست!"
          className="min-h-24 w-full resize-y rounded-xl border border-border bg-bg px-3.5 py-3 text-base leading-loose text-ink placeholder:text-muted/70"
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
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {text.length}
          </span>
          <span className="text-[0.72rem] text-muted">کاراکتر</span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {tokenCount}
          </span>
          <span className="text-[0.72rem] text-muted">توکن</span>
        </div>
        <div className="rounded-xl border border-border bg-surface px-3 py-3 text-center">
          <span className="block text-2xl font-extrabold text-accent">
            {ratio}
          </span>
          <span className="text-[0.72rem] text-muted">
            کاراکتر به ازای هر توکن
          </span>
        </div>
      </div>

      <div className="card-shadow mt-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <p className="mb-3 text-[0.9rem] font-semibold text-ink">
          نمایش توکن‌ها
        </p>
        <div
          dir="auto"
          aria-live="polite"
          className="flex min-h-14 flex-wrap items-center gap-1.5 leading-loose"
        >
          {tokenCount === 0 ? (
            <span className="text-sm text-muted">
              چیزی تایپ کن تا توکن‌ها اینجا نشون داده بشن…
            </span>
          ) : (
            <TokenChips tokens={tokens} />
          )}
        </div>
        <p className="mt-3 text-[0.82rem] leading-loose text-muted">
          هر رنگ فقط برای اینه که توکن‌های پشت سر هم از هم جدا دیده بشن،
          معنای خاصی نداره.
        </p>
      </div>
    </>
  );
}
