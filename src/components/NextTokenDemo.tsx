"use client";

import { useState } from "react";
import { PREDICT_CHAINS, type PredictOption } from "@/lib/content";
import { formatNumber, formatPct, type Lang } from "@/lib/format";

type HistoryItem = { text: string; pct: number; byModel: boolean };

function topOption(options: readonly PredictOption[]) {
  return options.reduce((best, option) =>
    option.pct > best.pct ? option : best,
  );
}

export function NextTokenDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const [chainKey, setChainKey] = useState<"fa" | "en">(lang);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const chain = PREDICT_CHAINS[chainKey];
  const totalSteps = chain.steps.length;
  const step = history.length;
  const done = step >= totalSteps;
  const options = done ? [] : chain.steps[step];
  const top = options.length > 0 ? topOption(options) : null;
  const fullText = chain.start + history.map((item) => item.text).join("");

  const last = history.length > 0 ? history[history.length - 1] : null;
  const lastTop = last ? topOption(chain.steps[history.length - 1]) : null;
  const lastWasTop = last && lastTop ? last.text === lastTop.text : false;

  const startChain = (key: "fa" | "en") => {
    setChainKey(key);
    setHistory([]);
  };

  const choose = (option: PredictOption) => {
    if (done) return;
    setHistory((prev) => [
      ...prev,
      { text: option.text, pct: option.pct, byModel: false },
    ]);
  };

  const letModelFinish = () => {
    setHistory((prev) => {
      if (prev.length >= totalSteps) return prev;
      const rest = chain.steps.slice(prev.length).map((stepOptions) => {
        const best = topOption(stepOptions);
        return { text: best.text, pct: best.pct, byModel: true };
      });
      return [...prev, ...rest];
    });
  };

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="text-[0.9rem] font-semibold text-ink">
          {isFa
            ? "آزمایش کن: خودت جای مدل، توکن بعدی رو انتخاب کن"
            : "Try it: you be the model and pick the next token"}
        </label>
        <div className="flex gap-1.5">
          {(["fa", "en"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => startChain(key)}
              aria-pressed={chainKey === key}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                chainKey === key
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              {key === "fa" ? (isFa ? "فارسی" : "Persian") : "English"}
            </button>
          ))}
        </div>
      </div>

      <div
        dir={chain.dir}
        aria-live="polite"
        className="min-h-12 rounded-xl border border-border bg-surface-2 px-4 py-3 text-[1.08rem] leading-loose text-ink"
      >
        <span>{chain.start}</span>
        {history.map((item, index) => (
          <span
            key={`${item.text}-${index}`}
            className="whitespace-pre-wrap rounded-md bg-tok1 px-0.5 font-semibold text-ink"
          >
            {item.text}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[0.78rem] font-semibold text-muted">
          {done
            ? isFa
              ? "جمله کامل شد"
              : "Sentence complete"
            : isFa
              ? `قدم ${formatNumber(step + 1, lang)} از ${formatNumber(totalSteps, lang)}`
              : `Step ${formatNumber(step + 1, lang)} of ${formatNumber(totalSteps, lang)}`}
        </span>
        <div className="flex items-center gap-1.5" aria-hidden>
          {chain.steps.map((_, index) => (
            <span
              key={index}
              className={`size-2 rounded-full transition-colors ${
                index < step ? "bg-accent" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className="mt-3 flex flex-col gap-2"
        role="group"
        aria-label={isFa ? "گزینه‌های توکن بعدی" : "Next token options"}
      >
        {options.map((option) => {
          const isTop = top?.text === option.text;
          return (
            <button
              key={option.text}
              type="button"
              onClick={() => choose(option)}
              className="relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl border border-border bg-surface px-3.5 py-2.5 text-start text-[0.95rem] text-ink transition-colors hover:border-accent"
            >
              <span
                aria-hidden
                className="candidate-fill absolute inset-y-0 start-0 bg-tok3"
                style={{ width: `${option.pct}%` }}
              />
              <span className="relative z-10 flex flex-wrap items-center gap-2 font-medium">
                <span dir={chain.dir}>{option.text.trim()}</span>
                {isTop && (
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.65rem] font-bold text-accent">
                    {isFa ? "محتمل‌ترین" : "Most likely"}
                  </span>
                )}
              </span>
              <span className="relative z-10 shrink-0 text-xs text-muted">
                {formatPct(option.pct, lang)}
              </span>
            </button>
          );
        })}
      </div>

      {last && lastTop && (
        <p
          aria-live="polite"
          className="mt-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.84rem] leading-loose text-ink"
        >
          {last.byModel ? (
            isFa ? (
              <>
                مدل بقیهٔ جمله رو با محتمل‌ترین گزینه‌ها کامل کرد؛ یعنی هر بار
                گزینه‌ای رو انتخاب کرد که بالاترین احتمال رو داشت.
              </>
            ) : (
              <>
                The model finished the sentence with the most likely options —
                each time it picked the one with the highest probability.
              </>
            )
          ) : lastWasTop ? (
            isFa ? (
              <>
                تو <b dir="auto">«{last.text.trim()}»</b> رو انتخاب کردی که
                محتمل‌ترین گزینه بود ({formatPct(last.pct, lang)}). مدل واقعی هم
                معمولاً همین گزینهٔ با بالاترین احتمال رو برمی‌داره.
              </>
            ) : (
              <>
                You picked <b dir="auto">“{last.text.trim()}”</b>, which was the
                most likely option ({formatPct(last.pct, lang)}). A real model
                usually picks that highest-probability option too.
              </>
            )
          ) : isFa ? (
            <>
              تو <b dir="auto">«{last.text.trim()}»</b> رو انتخاب کردی (
              {formatPct(last.pct, lang)})؛ ولی محتمل‌ترین گزینه{" "}
              <b dir="auto">«{lastTop.text.trim()}»</b> بود (
              {formatPct(lastTop.pct, lang)}). مدل واقعی معمولاً بالاترین احتمال
              رو انتخاب می‌کنه، ولی گاهی از گزینه‌های دیگه هم نمونه می‌گیره.
            </>
          ) : (
            <>
              You picked <b dir="auto">“{last.text.trim()}”</b> (
              {formatPct(last.pct, lang)}); but the most likely option was{" "}
              <b dir="auto">“{lastTop.text.trim()}”</b> (
              {formatPct(lastTop.pct, lang)}). A real model usually picks the
              highest probability, though sometimes it samples from the other
              options too.
            </>
          )}
        </p>
      )}

      {done && (
        <p
          aria-live="polite"
          className="mt-3 rounded-xl bg-accent-soft px-3.5 py-2.5 text-[0.86rem] leading-loose font-semibold text-ink"
        >
          {isFa
            ? "تموم شد — همین جوری، توکن به توکن، یه جملهٔ کامل ساخته شد! 🎉"
            : "Done — just like that, token by token, a whole sentence got built! 🎉"}{" "}
          <span dir={chain.dir} className="font-normal">
            ({fullText.trim()})
          </span>
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={letModelFinish}
          disabled={done}
          className="cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border"
        >
          {isFa
            ? "بذار مدل بقیه رو کامل کنه"
            : "Let the model finish the rest"}
        </button>
        <button
          type="button"
          onClick={() => startChain(chainKey)}
          className="cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          {isFa ? "شروع دوباره" : "Start over"}
        </button>
      </div>
    </div>
  );
}
