"use client";

import { useMemo, useState } from "react";
import { EMBED_WORDS } from "@/lib/content";
import { toFa } from "@/lib/format";
import { euclidean } from "@/lib/tokenizer";
import { SimulationNote } from "./ui";

const LABEL_POSITION: Record<string, string> = {
  cat: "bottom-full left-1/2 mb-1 -translate-x-1/2",
  dog: "top-full left-1/2 mt-1 -translate-x-1/2",
  car: "left-full top-1/2 ml-1 -translate-y-1/2",
  banana: "left-full top-1/2 ml-1 -translate-y-1/2",
};

function formatNumber(value: number) {
  return toFa(value.toFixed(2)).replace(".", "٫");
}

export function EmbeddingScatter() {
  const [selected, setSelected] = useState<string[]>([]);

  const positions = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(EMBED_WORDS).map(([name, vec]) => [
          name,
          { x: vec[0] * 85 + 7, y: (1 - vec[1]) * 80 + 8 },
        ]),
      ) as Record<string, { x: number; y: number }>,
    [],
  );

  const maxDistance = useMemo(() => {
    const names = Object.keys(EMBED_WORDS);
    let max = 0;
    for (let i = 0; i < names.length; i += 1) {
      for (let j = i + 1; j < names.length; j += 1) {
        max = Math.max(
          max,
          euclidean(EMBED_WORDS[names[i]], EMBED_WORDS[names[j]]),
        );
      }
    }
    return max;
  }, []);

  const toggle = (name: string) => {
    setSelected((prev) => {
      if (prev.includes(name)) return prev.filter((word) => word !== name);
      const next = [...prev, name];
      return next.length > 2 ? next.slice(next.length - 2) : next;
    });
  };

  let distance: number | null = null;
  let verdict: string | null = null;
  if (selected.length === 2) {
    const [first, second] = selected;
    distance = euclidean(EMBED_WORDS[first], EMBED_WORDS[second]);
    if (distance < maxDistance * 0.35) verdict = "خیلی نزدیک";
    else if (distance < maxDistance * 0.7) verdict = "نسبتاً دور";
    else verdict = "خیلی دور";
  }

  let result = "دو کلمه رو انتخاب کن تا فاصلهٔ اون‌ها تو فضای vector حساب بشه.";
  if (selected.length === 2 && distance !== null) {
    const [first, second] = selected;
    result = `فاصلهٔ ${first} و ${second} = ${formatNumber(distance)} — یعنی از نظر مدل ${verdict} هستن.`;
  } else if (selected.length === 1) {
    result = `«${selected[0]}» انتخاب شد؛ یه کلمهٔ دیگه هم انتخاب کن تا فاصله‌شون حساب بشه.`;
  }

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.9rem] font-semibold text-ink">
          Vector (Embedding) — دو کلمه انتخاب کن تا فاصلهٔ واقعی رو ببینی
        </p>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => setSelected([])}
            className="cursor-pointer rounded-full border border-border bg-surface-2 px-3 py-1 text-[0.72rem] font-medium text-muted transition-colors hover:border-accent hover:text-ink"
          >
            پاک کردن انتخاب
          </button>
        )}
      </div>

      <p className="mt-1 text-[0.8rem] text-muted">
        روی نقطه‌های نمودار یا دکمه‌های پایین کلیک کن.
      </p>

      <div
        dir="ltr"
        className="relative mx-auto mt-4 h-64 w-full max-w-[360px] rounded-xl border border-border bg-surface-2"
      >
        {selected.length === 2 && (
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line
              x1={positions[selected[0]].x}
              y1={positions[selected[0]].y}
              x2={positions[selected[1]].x}
              y2={positions[selected[1]].y}
              stroke="var(--accent)"
              strokeWidth={2}
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}

        {Object.entries(EMBED_WORDS).map(([name]) => {
          const position = positions[name];
          const isSelected = selected.includes(name);
          return (
            <button
              key={name}
              type="button"
              onClick={() => toggle(name)}
              aria-pressed={isSelected}
              aria-label={`انتخاب ${name}`}
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
              className="group absolute z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span
                aria-hidden
                className={`block size-4 rounded-full border-2 border-accent transition-colors ${
                  isSelected
                    ? "bg-accent"
                    : "bg-tok3 group-hover:bg-accent-soft"
                }`}
              />
              <span
                aria-hidden
                dir="ltr"
                className={`absolute whitespace-nowrap text-xs font-semibold ${
                  LABEL_POSITION[name] ?? "left-full ml-1"
                } ${isSelected ? "text-accent" : "text-ink"}`}
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="انتخاب کلمه‌ها"
      >
        {Object.keys(EMBED_WORDS).map((name) => {
          const isSelected = selected.includes(name);
          return (
            <button
              key={name}
              type="button"
              dir="ltr"
              onClick={() => toggle(name)}
              aria-pressed={isSelected}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                isSelected
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-3 min-h-6 text-center text-[0.9rem] leading-relaxed text-ink"
      >
        {result}
      </p>

      {distance !== null && (
        <div className="mt-2 flex items-center gap-3">
          <span className="shrink-0 text-[0.72rem] text-muted">نزدیک</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${(distance / maxDistance) * 100}%` }}
            />
          </div>
          <span className="shrink-0 text-[0.72rem] text-muted">دور</span>
        </div>
      )}

      {selected.length > 0 && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {selected.map((name) => (
            <div
              key={name}
              className="rounded-xl border border-border bg-surface-2 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="font-mono text-sm font-bold text-ink"
                >
                  {name}
                </span>
                <span className="text-[0.68rem] text-muted">
                  vector نمونه (۵ بُعد)
                </span>
              </div>
              <div dir="ltr" className="mt-2 grid grid-cols-5 gap-1.5">
                {EMBED_WORDS[name].map((value, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="flex h-10 w-full items-end rounded bg-surface p-0.5">
                      <span
                        className="w-full rounded-sm bg-accent/60"
                        style={{ height: `${Math.max(value * 100, 4)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[0.64rem] text-muted">
                      {value.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <SimulationNote className="mt-3">
        این vectorها نمونهٔ دستی‌ساخته‌ان و نمودار فقط دو بُعد اولشون رو نشون
        می‌ده (محور افقی بُعد ۱ و محور عمودی بُعد ۲). تو یه LLM واقعی این تعداد
        صدها یا هزاره؛ ولی همین برش دوبعدی هم نشون می‌ده cat و dog به هم
        نزدیکن و این نزدیکی ربطی به شمارهٔ IDشون نداره و از معنا میاد.
      </SimulationNote>
    </div>
  );
}
