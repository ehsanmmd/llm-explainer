"use client";

import { useState } from "react";
import {
  ATTN_TOKENS,
  getAttentionRow,
  QKV_QUERY_IDS,
  type AttnTokenId,
} from "@/lib/content";
import { formatPct, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

export function QkvDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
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
          {isFa ? "ماشین QKV رو زنده ببین" : "Watch the QKV machine live"}
        </p>
        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.68rem] font-bold text-muted">
          {isFa ? "نمونهٔ ساده‌شده" : "Simplified example"}
        </span>
      </div>
      <p className="mt-1 text-[0.86rem] leading-loose text-muted">
        {isFa
          ? "یه توکن رو به‌عنوان Query انتخاب کن تا ببینی چطور با Keyها مقایسه می‌شه و Valueها با چه نسبتی قاطی می‌شن."
          : "Pick a token as the Query to see how it gets compared against the Keys and how the Values get mixed in."}
      </p>

      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-label={isFa ? "انتخاب Query" : "Pick a Query"}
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
                  ? "border-accent bg-accent text-on-accent"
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
            {isFa
              ? "۱. Query — «"
              : "1. Query — what does “"}
            <span dir="ltr">{queryToken.text}</span>
            {isFa
              ? "» به زبان آدمی چی لازم داره؟"
              : "” need, in plain English?"}
          </p>
          <p className="mt-1.5 text-[0.88rem] leading-loose text-ink">
            {queryToken.query[lang]}
          </p>
          <p className="mt-2 rounded-lg bg-surface px-3 py-2 text-[0.78rem] leading-loose text-muted">
            {isFa
              ? "این جمله‌ها رو ما آدم‌ها برای فهم راحت‌تر نوشتیم؛ مدل واقعاً برچسبی مثل «صفت» یا «ضمیر» نداره. Query و Key در واقع فقط بردارهای عددی‌اند و مدل در training یاد گرفته کدوم الگوها رو برجسته کنه — ما این رفتار رو به زبان آدمی این‌طور توصیف می‌کنیم."
              : "These sentences are our human-friendly descriptions; the model doesn’t actually have labels like “adjective” or “pronoun.” Query and Key are really just numeric vectors, and the model learned during training which patterns to highlight — we’re just describing that behavior in plain English."}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface-2 p-3.5">
          <p className="text-[0.76rem] font-bold text-accent">
            {isFa
              ? "۲. مقایسهٔ Query با Keyها"
              : "2. Comparing the Query with the Keys"}
          </p>
          <p className="mt-1 text-[0.82rem] leading-loose text-muted">
            {isFa
              ? "هر Key که بیشتر با Query هم‌جهت باشه امتیاز بالاتری می‌گیره؛ بعد softmax امتیازها رو به درصدهایی تبدیل می‌کنه که جمعشون ۱۰۰ بشه."
              : "The more aligned a Key is with the Query, the higher its score; then softmax turns the scores into percentages that add up to 100."}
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
                    — {token.key[lang]}
                  </span>
                </span>
                <span className="relative z-10 shrink-0 text-xs text-muted">
                  {formatPct(pct, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-2 p-3.5">
          <p className="text-[0.76rem] font-bold text-accent">
            {isFa ? "۳. قاطی کردن Valueها" : "3. Mixing the Values"}
          </p>
          <p className="mt-1 text-[0.82rem] leading-loose text-muted">
            {isFa ? (
              <>
                بازنمایی جدید «<span dir="ltr">{queryToken.text}</span>» می‌شه
                ترکیبی از Value همهٔ کلمه‌ها، به نسبت همون درصدها. بخش‌های
                بزرگ‌تر یعنی اطلاعات بیشتری از اون کلمه گرفته می‌شه:
              </>
            ) : (
              <>
                The new representation of “
                <span dir="ltr">{queryToken.text}</span>” becomes a mix of all
                the words’ Values, in proportion to those percentages. Bigger
                chunks mean more information gets pulled from that word:
              </>
            )}
          </p>
          <div
            dir="ltr"
            role="img"
            aria-label={
              isFa
                ? `ترکیب Valueها برای ${queryToken.text}`
                : `Value mix for ${queryToken.text}`
            }
            className="mt-3 flex h-5 w-full overflow-hidden rounded-full border border-border bg-surface"
          >
            {topRows.map(({ token, pct }, index) => (
              <span
                key={token.id}
                title={`${token.label}: ${formatPct(pct, lang)}`}
                style={{
                  width: `${pct}%`,
                  background: `var(--tok${(index % 6) + 1})`,
                }}
              />
            ))}
            {rest > 0 && (
              <span
                title={
                  isFa
                    ? `بقیه: ${formatPct(rest, lang)}`
                    : `Rest: ${formatPct(rest, lang)}`
                }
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
                <span className="text-muted">{formatPct(pct, lang)}</span>
              </span>
            ))}
            {rest > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[0.76rem] text-muted">
                <span aria-hidden className="size-2.5 rounded-full bg-border" />
                {isFa ? "بقیه" : "Rest"} {formatPct(rest, lang)}
              </span>
            )}
          </div>
          {top && (
            <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-[0.84rem] leading-loose text-ink">
              {isFa ? (
                <>
                  یعنی بازنمایی جدید «
                  <span dir="ltr">{queryToken.text}</span>» حالا بیشترین
                  اطلاعات رو از <b dir="ltr">{top.token.label}</b> (
                  {formatPct(top.pct, lang)}) داره — بدون این که کسی صریحاً گفته
                  باشه کدوم کلمه مهمه.
                </>
              ) : (
                <>
                  So the new representation of “
                  <span dir="ltr">{queryToken.text}</span>” now has the most
                  info from <b dir="ltr">{top.token.label}</b> (
                  {formatPct(top.pct, lang)}) — without anyone explicitly saying
                  which word matters.
                </>
              )}
            </p>
          )}
        </div>
      </div>

      <SimulationNote className="mt-4" lang={lang}>
        {isFa
          ? "درصدها و برچسب‌های این دمو نمونه‌ان و از یه مدل واقعی نیومدن؛ فقط نقش Query، Key و Value رو ساده نشون می‌دن."
          : "The percentages and labels in this demo are samples, not from a real model; they just show the roles of Query, Key, and Value in a simple way."}
      </SimulationNote>
    </div>
  );
}
