"use client";

import { useState } from "react";
import { BANK_SENTENCES } from "@/lib/content";
import { toFa } from "@/lib/format";
import { SimulationNote } from "./ui";

export function BankDemo() {
  const [index, setIndex] = useState(0);
  const [disabledWords, setDisabledWords] = useState<string[]>([]);
  const sentence = BANK_SENTENCES[index];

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
    meaningLabel = "🤷 هنوز مشخص نیست";
  } else if (activePull < 50) {
    meaningLabel = `کم‌کم به سمت ${sentence.meaning} می‌ره`;
  } else {
    meaningLabel = sentence.meaning;
  }

  const summary =
    activePull === 0
      ? "هیچ کلمه‌ای فعال نیست؛ bank بدون context وسط مونده و معنی‌ش هنوز مشخص نیست."
      : `${toFa(activePull)}٪ از کشش کلمه‌های اطراف، بازنمایی bank رو به سمت ${sentence.meaning} برده.`;

  const chunks = sentence.text.split(/(\s+)/);

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        یک کلمه، دو معنی کاملاً متفاوت
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {BANK_SENTENCES.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            aria-pressed={index === itemIndex}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              index === itemIndex
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            جملهٔ {toFa(itemIndex + 1)}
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
          <span>💰 بانک (نهاد مالی)</span>
          <span>🏞️ کنار رودخانه</span>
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
          جایگاه اولیه (بدون context) وسط خطه
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="text-sm text-muted">
          معنی کلمهٔ{" "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">
            bank
          </code>{" "}
          اینجا:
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
            کلمه‌هایی که bank بهشون توجه می‌کنه
          </p>
          {hasDisabled && (
            <button
              type="button"
              onClick={enableAll}
              className="cursor-pointer rounded-full border border-border bg-surface-2 px-3 py-1 text-[0.72rem] font-medium text-muted transition-colors hover:border-accent hover:text-ink"
            >
              همه رو روشن کن
            </button>
          )}
        </div>
        <p className="mt-1 text-[0.78rem] leading-loose text-muted">
          روی هر کلمه کلیک کن تا خاموش یا روشن بشه و ببین چطور معنی bank رو
          می‌کشن:
        </p>
        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-label="کلمه‌های context"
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
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface text-muted hover:border-accent"
                }`}
              >
                <span dir="ltr" className="font-mono">
                  {item.word}
                </span>
                <span className="ms-1.5 opacity-80">
                  {toFa(item.weight)}٪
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

      <SimulationNote className="mt-3">
        درصدهای توجه و جایگاه bank نمونهٔ ساده‌شده‌ان؛ تو مدل واقعی این کشش تو
        چندین لایه و بین ده‌ها بُعد اتفاق می‌افته. نکتهٔ اصلی اینه: embedding
        اولیهٔ bank تو هر دو جمله یکیه، ولی context هر جمله بازنمایی متفاوتی
        می‌سازه.
      </SimulationNote>
    </div>
  );
}
