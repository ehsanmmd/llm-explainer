"use client";

import { useState } from "react";
import {
  ATTN_TOKENS,
  getAttentionRow,
  type AttnTokenId,
} from "@/lib/content";
import { formatPct, type Lang } from "@/lib/format";
import { BarRow, SimulationNote } from "./ui";

export function AttentionDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const [selectedId, setSelectedId] = useState<AttnTokenId>("it");
  const selected =
    ATTN_TOKENS.find((token) => token.id === selectedId) ?? ATTN_TOKENS[0];
  const rows = getAttentionRow(selectedId);
  const top = rows[0];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="mb-2 text-[0.82rem] font-semibold text-muted">
        {isFa
          ? "روی هر کلمه‌ای کلیک کن تا ببینی به کدوم کلمه‌ها توجه می‌کنه"
          : "Click any word to see which words it pays attention to"}
      </p>

      <div
        dir="ltr"
        className="rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[1.08rem] leading-loose text-ink"
      >
        {ATTN_TOKENS.map((token, index) => (
          <span key={token.id}>
            <button
              type="button"
              onClick={() => setSelectedId(token.id)}
              aria-pressed={selectedId === token.id}
              className={`cursor-pointer rounded-md px-1 py-0.5 font-sans text-[1.08rem] transition-colors ${
                selectedId === token.id
                  ? "bg-accent font-bold text-white"
                  : "font-medium text-ink hover:bg-accent-soft"
              }`}
            >
              {token.text}
            </button>
            {index < ATTN_TOKENS.length - 1 ? " " : ""}
          </span>
        ))}
      </div>

      <p className="mt-3 text-[0.88rem] leading-loose text-muted">
        {isFa ? (
          <>
            کلمهٔ انتخاب‌شده (نارنجی) داره «سؤال» می‌پرسه و به کلمه‌هایی که
            اطلاعات مرتبط دارن توجه می‌کنه. مثلاً وقتی روی{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
              it
            </code>{" "}
            کلیک کنی، می‌بینی که بیشتر از همه به{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
              animal
            </code>{" "}
            توجه می‌کنه.
          </>
        ) : (
          <>
            The selected word (orange) is asking a “question” and paying
            attention to the words that carry relevant info. For example, click
            on{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
              it
            </code>{" "}
            and you’ll see it pays the most attention to{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
              animal
            </code>
            .
          </>
        )}
      </p>

      <SimulationNote className="mt-3" lang={lang}>
        {isFa
          ? "این درصدها نمونه‌ان، نه خروجی یه مدل واقعی؛ فقط می‌خوان نشون بدن هر کلمه بیشتر به کدوم کلمه‌ها توجه می‌کنه."
          : "These percentages are samples, not the output of a real model; they’re just here to show which words each word pays more attention to."}
      </SimulationNote>

      <div id="attn-bars" aria-live="polite" className="mt-4">
        <p className="text-[0.82rem] font-semibold text-muted">
          {isFa ? "توجه از طرف «" : "Attention from “"}
          <span dir="ltr">{selected.text}</span>
          {isFa ? "»" : "”"}
        </p>
        <div className="mt-2 flex flex-col gap-2">
          {rows.map(({ token, pct }) => (
            <BarRow
              key={token.id}
              pct={pct}
              lang={lang}
              label={
                <>
                  <span dir="ltr" className="font-medium">
                    {token.label}
                  </span>
                  {token.id === selectedId && (
                    <span className="text-[0.7rem] text-muted">
                      {isFa ? "(خودش)" : "(itself)"}
                    </span>
                  )}
                </>
              }
            />
          ))}
        </div>
        {top && (
          <p className="mt-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.88rem] leading-loose text-ink">
            {isFa ? (
              <>
                بیشترین توجه «<span dir="ltr">{selected.text}</span>» به «
                <span dir="ltr">{top.token.text}</span>» هست (
                {formatPct(top.pct, lang)}).
              </>
            ) : (
              <>
                Most of “<span dir="ltr">{selected.text}</span>”’s attention goes
                to “<span dir="ltr">{top.token.text}</span>” (
                {formatPct(top.pct, lang)}).
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
