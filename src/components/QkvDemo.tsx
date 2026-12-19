"use client";

import { useState } from "react";
import {
  ATTN_TOKENS,
  getAttentionRow,
  QKV_QUERY_IDS,
  type AttnTokenId,
} from "@/lib/content";
import { toFa } from "@/lib/format";
import { SimulationNote } from "./ui";

export function QkvDemo() {
  const [queryId, setQueryId] = useState<AttnTokenId>("it");
  const queryToken =
    ATTN_TOKENS.find((token) => token.id === queryId) ?? ATTN_TOKENS[7];
  const rows = getAttentionRow(queryId);
  const topRows = rows.slice(0, 5);
  const topSum = topRows.reduce((sum, item) => sum + item.pct, 0);
  const rest = 100 - topSum;
  const top = rows[0];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.9rem] font-semibold text-ink">
          ماشین QKV رو زنده ببین
        </p>
        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.68rem] font-bold text-muted">
          نمونهٔ ساده‌شده
        </span>
      </div>
      <p className="mt-1 text-[0.86rem] leading-loose text-muted">
        یه توکن رو به‌عنوان Query انتخاب کن تا ببینی چطور با Keyها مقایسه
        می‌شه و Valueها با چه نسبتی قاطی می‌شن.
      </p>

      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-label="انتخاب Query"
      >
        {QKV_QUERY_IDS.map((id) => {
          const token = ATTN_TOKENS.find((item) => item.id === id);
          if (!token) return null;
          const isActive = id === queryId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setQueryId(id)}
              aria-pressed={isActive}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              <span dir="ltr">{token.text}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-4 flex flex-col gap-3">
        <div className="rounded-xl border border-border bg-surface-2 p-3.5">
          <p className="text-[0.76rem] font-bold text-accent">
            ۱. Query — «<span dir="ltr">{queryToken.text}</span>» چی لازم داره؟
          </p>
          <p className="mt-1.5 text-[0.88rem] leading-loose text-ink">
            {queryToken.query}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface-2 p-3.5">
          <p className="text-[0.76rem] font-bold text-accent">
            ۲. مقایسهٔ Query با Keyها
          </p>
          <p className="mt-1 text-[0.82rem] leading-loose text-muted">
            هر Key که بیشتر با Query هم‌جهت باشه امتیاز بالاتری می‌گیره؛ بعد
            softmax امتیازها رو به درصدهایی تبدیل می‌کنه که جمعشون ۱۰۰ بشه.
          </p>
          <div className="mt-3 flex flex-col gap-1.5">
            {rows.map(({ token, pct }, index) => (
              <div
                key={token.id}
                className={`relative flex items-center justify-between gap-2 overflow-hidden rounded-lg border bg-surface px-3 py-1.5 text-[0.84rem] ${
                  index === 0 ? "border-accent/50" : "border-border"
                }`}
              >
                <span
                  aria-hidden
                  className="candidate-fill absolute inset-y-0 start-0 bg-tok3"
                  style={{ width: `${pct}%` }}
                />
                <span className="relative z-10 flex flex-wrap items-center gap-1.5 text-ink">
                  <b dir="ltr">{token.label}</b>
                  <span className="text-[0.74rem] text-muted">
                    — {token.key}
                  </span>
                </span>
                <span className="relative z-10 shrink-0 text-xs text-muted">
                  {toFa(pct)}٪
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-2 p-3.5">
          <p className="text-[0.76rem] font-bold text-accent">
            ۳. قاطی کردن Valueها
          </p>
          <p className="mt-1 text-[0.82rem] leading-loose text-muted">
            بازنمایی جدید «<span dir="ltr">{queryToken.text}</span>» می‌شه
            ترکیبی از Value همهٔ کلمه‌ها، به نسبت همون درصدها. بخش‌های بزرگ‌تر
            یعنی اطلاعات بیشتری از اون کلمه گرفته می‌شه:
          </p>
          <div
            dir="ltr"
            role="img"
            aria-label={`ترکیب Valueها برای ${queryToken.text}`}
            className="mt-3 flex h-5 w-full overflow-hidden rounded-full border border-border bg-surface"
          >
            {topRows.map(({ token, pct }, index) => (
              <span
                key={token.id}
                title={`${token.label}: ${pct}%`}
                style={{
                  width: `${pct}%`,
                  background: `var(--tok${(index % 6) + 1})`,
                }}
              />
            ))}
            {rest > 0 && (
              <span
                title={`بقیه: ${rest}%`}
                style={{ width: `${rest}%` }}
                className="bg-border"
              />
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {topRows.map(({ token, pct }, index) => (
              <span
                key={token.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[0.76rem] text-ink"
              >
                <span
                  aria-hidden
                  className="size-2.5 rounded-full"
                  style={{ background: `var(--tok${(index % 6) + 1})` }}
                />
                <span dir="ltr">{token.label}</span>
                <span className="text-muted">{toFa(pct)}٪</span>
              </span>
            ))}
            {rest > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[0.76rem] text-muted">
                <span aria-hidden className="size-2.5 rounded-full bg-border" />
                بقیه {toFa(rest)}٪
              </span>
            )}
          </div>
          {top && (
            <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-[0.84rem] leading-loose text-ink">
              یعنی بازنمایی جدید «<span dir="ltr">{queryToken.text}</span>» حالا
              بیشترین اطلاعات رو از{" "}
              <b dir="ltr">{top.token.label}</b> ({toFa(top.pct)}٪) داره — بدون
              این که کسی صریحاً گفته باشه کدوم کلمه مهمه.
            </p>
          )}
        </div>
      </div>

      <SimulationNote className="mt-4">
        درصدها و برچسب‌های این دمو نمونه‌ان و از یه مدل واقعی نیومدن؛ فقط نقش
        Query، Key و Value رو ساده نشون می‌دن.
      </SimulationNote>
    </div>
  );
}
