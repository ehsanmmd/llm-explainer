"use client";

import { useState } from "react";
import { CONTEXT_SENTENCES } from "@/lib/content";
import { formatPct, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

export function ContextDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const [index, setIndex] = useState(0);
  const [disabledWords, setDisabledWords] = useState<string[]>([]);
  const sentences = CONTEXT_SENTENCES[lang];
  const sentence = sentences[index];
  const animalIsLeft = !isFa;
  const [animalSentence, computerSentence] = sentences;
  const leftMeaning = animalIsLeft ? animalSentence : computerSentence;
  const rightMeaning = animalIsLeft ? computerSentence : animalSentence;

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
  const direction =
    sentence.id === "animal"
      ? animalIsLeft
        ? -1
        : 1
      : animalIsLeft
        ? 1
        : -1;
  const markerPosition = 50 + direction * (activePull / 100) * 38;

  const meaningLabel =
    activePull === 0
      ? isFa
        ? "🤷 هنوز مشخص نیست"
        : "🤷 Not clear yet"
      : activePull < 50
        ? isFa
          ? `کم‌کم به سمت ${sentence.emoji} ${sentence.meaning}`
          : `Slowly drifting toward ${sentence.emoji} ${sentence.meaning}`
        : `${sentence.emoji} ${sentence.meaning}`;

  const summary =
    activePull === 0
      ? isFa
        ? "هیچ‌کدوم از کلمه‌های اطراف روشن نیست؛ mouse بدون context وسط مونده و معنی‌ش هنوز مشخص نیست."
        : "None of the surrounding words are on; without context, mouse sits in the middle and its meaning isn’t clear yet."
      : activePull < 100
        ? isFa
          ? `فقط ${formatPct(activePull, lang)} از کلمه‌های اطراف روشنن؛ mouse داره به سمت ${sentence.emoji} ${sentence.meaning} می‌ره، ولی هنوز کاملاً مطمئن نیست.`
          : `Only ${formatPct(activePull, lang)} of the surrounding words are on; mouse is drifting toward ${sentence.emoji} ${sentence.meaning}, but it isn’t fully sure yet.`
        : isFa
          ? `همهٔ کلمه‌های اطراف روشنن؛ context کامل، معنی mouse رو به ${sentence.emoji} ${sentence.meaning} می‌کشه.`
          : `All the surrounding words are on; the full context pulls mouse’s meaning toward ${sentence.emoji} ${sentence.meaning}.`;

  const chunks = sentence.text.split(/(\s+)/);

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        {isFa
          ? "یک کلمه، دو معنی کاملاً متفاوت"
          : "One word, two completely different meanings"}
      </p>
      <p className="mt-1 text-[0.8rem] leading-loose text-muted">
        {isFa
          ? "یه جمله رو انتخاب کن و کلمه‌های اطراف رو روشن یا خاموش کن تا ببینی چطور معنی mouse رو به این طرف یا اون طرف می‌کشن."
          : "Pick a sentence, then toggle the surrounding words to see how they pull mouse’s meaning one way or the other."}
      </p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {sentences.map((item, itemIndex) => {
          const selected = index === itemIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-pressed={selected}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-start transition-colors ${
                selected
                  ? "border-accent bg-accent-soft/70 ring-1 ring-accent"
                  : "border-border bg-surface-2 hover:border-accent"
              }`}
            >
              <span aria-hidden className="text-xl">
                {item.emoji}
              </span>
              <span
                className={`text-[0.86rem] font-bold ${
                  selected ? "text-accent" : "text-ink"
                }`}
              >
                {item.meaning}
              </span>
            </button>
          );
        })}
      </div>

      <div
        dir="ltr"
        className="mt-3 rounded-xl border border-border bg-surface-2 px-4 py-4 text-start text-[1.05rem] leading-loose text-ink"
      >
        {chunks.map((chunk, chunkIndex) => {
          if (/^\s+$/.test(chunk)) {
            return <span key={chunkIndex}>{chunk}</span>;
          }
          const match = chunk.match(/^([A-Za-z']+)([.,!?]*)$/);
          const bare = match ? match[1].toLowerCase() : "";
          const punct = match ? match[2] : "";

          if (bare === "mouse") {
            return (
              <mark
                key={chunkIndex}
                className="rounded-md bg-accent px-1.5 py-0.5 font-bold text-on-accent"
              >
                mouse
              </mark>
            );
          }

          const contextWord = sentence.context.find(
            (item) => item.word === bare,
          );
          if (contextWord) {
            const active = isActive(contextWord.word);
            return (
              <button
                key={chunkIndex}
                type="button"
                onClick={() => toggleWord(contextWord.word)}
                aria-pressed={active}
                aria-label={
                  isFa
                    ? `خاموش یا روشن کردن ${contextWord.word}`
                    : `Toggle ${contextWord.word}`
                }
                className={`cursor-pointer rounded-md px-1.5 py-0.5 align-baseline transition-colors ${
                  active
                    ? "bg-tok1 font-semibold text-ink ring-1 ring-accent/40 hover:ring-accent"
                    : "text-muted line-through decoration-1 hover:bg-surface"
                }`}
              >
                {match?.[1] ?? chunk}
                {punct}
              </button>
            );
          }

          return <span key={chunkIndex}>{chunk}</span>;
        })}
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.82rem] font-semibold text-ink">
            {isFa
              ? "کلمه‌های اطراف (روی هرکدوم بزن تا خاموش/روشن بشه)"
              : "Surrounding words (click any to turn it off/on)"}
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
        <div
          className="mt-2.5 grid gap-2 sm:grid-cols-3"
          role="group"
          aria-label={isFa ? "کلمه‌های اطراف" : "Surrounding words"}
        >
          {sentence.context.map((item) => {
            const active = isActive(item.word);
            return (
              <button
                key={item.word}
                type="button"
                onClick={() => toggleWord(item.word)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent-soft text-ink"
                    : "border-border bg-surface text-muted hover:border-accent"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className={`flex size-4 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-bold ${
                      active
                        ? "border-accent bg-accent text-on-accent"
                        : "border-border-strong bg-surface"
                    }`}
                  >
                    {active ? "✓" : ""}
                  </span>
                  <span dir="ltr" className="font-mono font-semibold">
                    {item.word}
                  </span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.68rem] font-bold ${
                    active
                      ? "bg-accent text-on-accent"
                      : "bg-surface-2 text-muted"
                  }`}
                >
                  {formatPct(item.weight, lang)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[0.76rem] leading-loose text-muted">
          {isFa
            ? "می‌تونی روی کلمه‌ها تو خود جمله هم کلیک کنی."
            : "You can also click the words right inside the sentence."}
        </p>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-surface-2 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.82rem] font-semibold text-ink">
            {isFa ? "معنی mouse اینجا:" : "Meaning of mouse here:"}
          </p>
          <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-[0.84rem] font-semibold text-accent">
            {meaningLabel}
          </span>
        </div>

        <div dir="ltr" className="mt-4">
          <div className="flex items-center justify-between gap-2 text-[0.78rem] font-bold text-ink">
            <span>
              {leftMeaning.emoji} {leftMeaning.meaning}
            </span>
            <span>
              {rightMeaning.emoji} {rightMeaning.meaning}
            </span>
          </div>
          <div className="relative mt-2.5 h-9">
            <div className="absolute inset-x-0 top-3.5 h-2 rounded-full bg-border" />
            <div
              className="absolute start-0 top-3.5 h-2 w-1/2 rounded-s-full"
              style={{
                background: animalIsLeft ? "var(--tok1)" : "var(--tok3)",
              }}
            />
            <div
              className="absolute end-0 top-3.5 h-2 w-1/2 rounded-e-full"
              style={{
                background: animalIsLeft ? "var(--tok3)" : "var(--tok1)",
              }}
            />
            <div className="absolute top-2.5 left-1/2 h-4 w-px -translate-x-1/2 bg-border-strong" />
            <div
              aria-hidden
              className="absolute top-1 flex h-7 -translate-x-1/2 items-center rounded-full border-2 border-surface bg-accent px-2.5 text-[0.72rem] font-bold text-on-accent shadow transition-[left] duration-500 ease-out"
              style={{ left: `${markerPosition}%` }}
            >
              mouse
            </div>
          </div>
          <p className="mt-1 text-center text-[0.68rem] text-muted">
            {isFa ? "وسط: بدون context" : "Center: no context"}
          </p>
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
          ? "درصدهای توجه و جایگاه mouse نمونهٔ ساده‌شده‌ان؛ تو مدل واقعی این کشش تو چندین لایه و بین ده‌ها بُعد اتفاق می‌افته. نکتهٔ اصلی اینه: embedding اولیهٔ mouse تو هر دو جمله یکیه، ولی context هر جمله بازنمایی متفاوتی می‌سازه."
          : "The attention percentages and mouse’s position here are simplified samples; in a real model this pull happens across many layers and dozens of dimensions. The main point: mouse’s initial embedding is the same in both sentences, but each sentence’s context builds a different representation."}
      </SimulationNote>
    </div>
  );
}
