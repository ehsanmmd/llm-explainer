"use client";

import { useMemo, useState } from "react";
import { EMBED_WORDS } from "@/lib/content";
import { euclidean } from "@/lib/tokenizer";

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

  let result = "دو کلمه رو انتخاب کن تا فاصلهٔ اون‌ها تو فضای vector حساب بشه.";
  if (selected.length === 2) {
    const [first, second] = selected;
    const distance = euclidean(EMBED_WORDS[first], EMBED_WORDS[second]);
    let verdict: string;
    if (distance < maxDistance * 0.35) verdict = "خیلی نزدیک";
    else if (distance < maxDistance * 0.7) verdict = "نسبتاً دور";
    else verdict = "خیلی دور";

    result = `فاصلهٔ ${first} و ${second} = ${distance.toFixed(2)} — یعنی از نظر مدل ${verdict} هستن.`;
  }

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        Vector (Embedding) — دو کلمه انتخاب کن تا فاصلهٔ واقعی رو ببینی
      </p>

      <div
        dir="ltr"
        className="relative mx-auto mt-4 h-64 w-full max-w-[360px] rounded-xl border border-border bg-surface-2"
      >
        {Object.entries(EMBED_WORDS).map(([name]) => {
          const position = positions[name];
          const isSelected = selected.includes(name);
          return (
            <div key={name}>
              <span
                aria-hidden
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                className={`absolute z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent transition-colors ${
                  isSelected ? "bg-accent" : "bg-tok3"
                }`}
              />
              <span
                aria-hidden
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                className={`pointer-events-none absolute z-10 translate-x-2 -translate-y-2 text-xs font-semibold ${
                  isSelected ? "text-accent" : "text-ink"
                }`}
              >
                {name}
              </span>
            </div>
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
      <p className="mt-2 text-[0.82rem] leading-loose text-muted">
        این فقط یه برش دوبعدی از یه vector چندبعدیه؛ ولی همین هم نشون می‌ده که
        cat و dog تو فضای vector به هم نزدیکن؛ این نزدیکی ربطی به شمارهٔ ID
        شون نداره و از معنا میاد.
      </p>
    </div>
  );
}
