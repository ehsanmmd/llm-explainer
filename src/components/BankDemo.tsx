"use client";

import { useState } from "react";
import { BANK_SENTENCES } from "@/lib/content";
import { formatNumber, formatPct, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

export function BankDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const [index, setIndex] = useState(0);
  const [disabledWords, setDisabledWords] = useState<string[]>([]);
  const sentences = BANK_SENTENCES[lang];
  const sentence = sentences[index];

  const isActive = (word: string) =>
    !disabledWords.includes(`${sentence.id}:${word}`);

  const toggleWord = (word: string) => {
    const key = `${sentence.id}:${word}`;
    setDisabledWords((prev) =>
      prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key],
    );
  };

  const enableAll = () => {
    setDisabledWords((prev) =>
      prev.filter((key) => !key.startsWith(`${sentence.id}:`)),
    );
  };

  const hasDisabled = sentence.context.some((item) => !isActive(item.word));

  const activePull = sentence.context.reduce(
    (sum, item) => sum + (isActive(item.word) ? item.weight : 0),
    0,
  );
  const direction = sentence.pole === "river" ? 1 : -1;
  const markerPosition = 50 + direction * (activePull / 100) * 38;

  let meaningLabel: string;
  if (activePull === 0) {
    meaningLabel = isFa ? "🤷 هنوز مشخص نیست" : "🤷 Not clear yet";
  } else if (activePull < 50) {
    meaningLabel = isFa
      ? `کم‌کم به سمت ${sentence.meaning} می‌ره`
      : `Slowly drifting toward ${sentence.meaning}`;
  } else {
    meaningLabel = sentence.meaning;
  }

  const summary =
    activePull === 0
      ? isFa
        ? "هیچ کلمه‌ای فعال نیست؛ bank بدون context وسط مونده و معنی‌ش هنوز مشخص نیست."
        : "No words are active; bank is sitting in the middle with no context, so its meaning isn’t clear yet."
      : isFa
        ? `${formatPct(activePull, lang)} از کشش کلمه‌های اطراف، بازنمایی bank رو به سمت ${sentence.meaning} برده.`
        : `${formatPct(activePull, lang)} of the pull from surrounding words has moved bank’s representation toward ${sentence.meaning}.`;

  const chunks = sentence.text.split(/(\s+)/);

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        {isFa
          ? "یک کلمه، دو معنی کاملاً متفاوت"
          : "One word, two completely different meanings"}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {sentences.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            aria-pressed={index === itemIndex}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              index === itemIndex
                ? "border-accent bg-accent text-on-accent"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            {isFa
              ? `جملهٔ ${formatNumber(itemIndex + 1, lang)}`
              : `Sentence ${formatNumber(itemIndex + 1, lang)}`}
          </button>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-3 min-h-12 rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[1.05rem] leading-loose text-ink"
      >
        {chunks.map((chunk, chunkIndex) => {
          if (/^\s+$/.test(chunk)) {
            return <span key={chunkIndex}>{chunk}</span>;
          }
          const match = chunk.match(/^([A-Za-z']+)([.,!?]*)$/);
          const bare = match ? match[1].toLowerCase() : "";
          const punct = match ? match[2] : "";

          if (bare === "bank") {
            return (
              <mark
                key={chunkIndex}
                className="rounded bg-tok1 px-1 text-ink"
              >
                bank
              </mark>
            );
          }

          const contextWord = sentence.context.find(
            (item) => item.word === bare,
          );
          if (contextWord) {
            const active = isActive(contextWord.word);
            return (
              <mark
                key={chunkIndex}
                className={`rounded px-1 transition-colors ${
                  active ? "bg-tok3 text-ink" : "bg-transparent text-muted"
                }`}
              >
                {match?.[1] ?? chunk}
                {punct}
              </mark>
            );
          }

          return <span key={chunkIndex}>{chunk}</span>;
        })}
      </div>

      <div className="mt-4 rounded-xl border border-border bg-surface-2 p-4">
        <div className="flex items-center justify-between gap-2 text-[0.82rem] font-semibold text-ink">
          <span>{isFa ? "💰 بانک (نهاد مالی)" : "💰 Bank (financial institution)"}</span>
          <span>{isFa ? "🏞️ کنار رودخانه" : "🏞️ Riverbank"}</span>
        </div>
        <div dir="ltr" className="relative mt-3 h-8">
          <div
            className="absolute inset-x-0 top-3 h-2 rounded-full"
            style={{
              background:
                "linear-gradient(to right, var(--tok1), var(--surface), var(--tok3))",
            }}
          />
          <div className="absolute top-1.5 left-1/2 h-5 w-px -translate-x-1/2 bg-border" />
          <div
            aria-hidden
            className="absolute top-1 flex h-6 -translate-x-1/2 items-center rounded-full border-2 border-accent bg-surface px-2 text-[0.68rem] font-bold text-accent shadow transition-[left] duration-500 ease-out"
            style={{ left: `${markerPosition}%` }}
          >
            bank
          </div>
        </div>
        <p className="mt-1 text-center text-[0.68rem] text-muted">
          {isFa
            ? "جایگاه اولیه (بدون context) وسط خطه"
            : "The starting point (no context) is in the middle"}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="text-sm text-muted">
          {isFa ? "معنی کلمهٔ " : "Meaning of the word "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
            bank
          </code>{" "}
          {isFa ? "اینجا:" : "here:"}
        </span>
        <span
          aria-live="polite"
          className="inline-block rounded-full bg-tok2 px-3 py-1 text-[0.86rem] font-semibold text-ink"
        >
          {meaningLabel}
        </span>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.82rem] font-semibold text-ink">
            {isFa
              ? "کلمه‌هایی که bank بهشون توجه می‌کنه"
              : "Words bank pays attention to"}
          </p>
          {hasDisabled && (
            <button
              type="button"
              onClick={enableAll}
              className="cursor-pointer rounded-full border border-border bg-surface-2 px-3 py-1 text-[0.72rem] font-medium text-muted transition-colors hover:border-accent hover:text-ink"
            >
              {isFa ? "همه رو روشن کن" : "Turn them all on"}
            </button>
          )}
        </div>
        <p className="mt-1 text-[0.78rem] leading-loose text-muted">
          {isFa
            ? "روی هر کلمه کلیک کن تا خاموش یا روشن بشه و ببین چطور معنی bank رو می‌کشن:"
            : "Click any word to turn it off or on and see how it pulls on bank’s meaning:"}
        </p>
        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-label={isFa ? "کلمه‌های context" : "Context words"}
        >
          {sentence.context.map((item) => {
            const active = isActive(item.word);
            return (
              <button
                key={item.word}
                type="button"
                onClick={() => toggleWord(item.word)}
                aria-pressed={active}
                className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent text-on-accent"
                    : "border-border bg-surface text-muted hover:border-accent"
                }`}
              >
                <span dir="ltr" className="font-mono">
                  {item.word}
                </span>
                <span className="ms-1.5 opacity-80">
                  {formatPct(item.weight, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.88rem] leading-loose text-ink"
      >
        {summary}
      </p>

      <SimulationNote className="mt-3" lang={lang}>
        {isFa
          ? "درصدهای توجه و جایگاه bank نمونهٔ ساده‌شده‌ان؛ تو مدل واقعی این کشش تو چندین لایه و بین ده‌ها بُعد اتفاق می‌افته. نکتهٔ اصلی اینه: embedding اولیهٔ bank تو هر دو جمله یکیه، ولی context هر جمله بازنمایی متفاوتی می‌سازه."
          : "The attention percentages and bank’s position here are simplified samples; in a real model this pull happens across many layers and dozens of dimensions. The main point: bank’s initial embedding is the same in both sentences, but each sentence’s context builds a different representation."}
      </SimulationNote>
    </div>
  );
}
