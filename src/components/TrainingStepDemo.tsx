"use client";

import { useState } from "react";
import { BarRow } from "./ui";

export function TrainingStepDemo() {
  const [matPct, setMatPct] = useState(25);
  const [steps, setSteps] = useState(0);

  const others = (100 - matPct) / 3;
  const rows = [
    { word: "mat", pct: Math.round(matPct) },
    { word: "dog", pct: Math.round(others) },
    { word: "banana", pct: Math.round(others) },
    { word: "car", pct: Math.round(others) },
  ];

  let note: string;
  if (steps === 0) {
    note = "قبل از دیدن مثال‌های زیاد، مدل عملاً داره حدس شانسی می‌زنه.";
  } else if (matPct < 90) {
    note = `بعد از ${steps} قدم آموزش، احتمال mat به ${Math.round(matPct)}% رسیده.`;
  } else {
    note = `بعد از ${steps} قدم، مدل تقریباً مطمئنه که جواب mat است — با میلیاردها قدم واقعی، همین اتفاق برای کل زبان می‌افته.`;
  }

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="mb-3 text-[0.9rem] font-semibold text-ink">
        مدل چی حدس می‌زنه؟
      </p>

      <div className="flex flex-col gap-2" aria-live="polite">
        {rows.map((row) => (
          <BarRow
            key={row.word}
            pct={row.pct}
            label={
              <span dir="ltr" className="font-medium">
                {row.word}
              </span>
            }
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setMatPct((prev) => prev + (96 - prev) * 0.4);
            setSteps((prev) => prev + 1);
          }}
          className="cursor-pointer rounded-full border border-accent bg-accent px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          یه قدم آموزش بزن
        </button>
        <button
          type="button"
          onClick={() => {
            setMatPct(25);
            setSteps(0);
          }}
          className="cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          ریست
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-3 text-center text-[0.88rem] leading-loose text-muted"
      >
        {note}
      </p>
    </div>
  );
}
