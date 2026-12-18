"use client";

import { useState } from "react";

export function TrainingPullDemo() {
  const [trained, setTrained] = useState(false);
  const dogPosition = trained ? "28%" : "85%";

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        جمله‌هایی که مدل تو داده می‌بینه
      </p>

      <div className="mt-3 divide-y divide-dashed divide-border">
        {[
          ["The ", "cat", "eats", " fish."],
          ["The ", "cat", "sleeps", " on the sofa."],
          ["The ", "dog", "eats", " meat."],
          ["The ", "dog", "sleeps", " on the floor."],
        ].map(([before, animal, verb, after]) => (
          <div
            key={animal + verb + after}
            dir="ltr"
            className="py-2 text-start text-[0.95rem] leading-loose text-ink"
          >
            {before}
            <mark className="rounded bg-tok1 px-1 text-ink">{animal}</mark>{" "}
            <mark className="rounded bg-tok1 px-1 text-ink">{verb}</mark>
            {after}
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="relative mt-6 h-24"
        aria-label="نمودار فاصلهٔ cat و dog"
      >
        <div className="absolute inset-x-0 top-8 h-0.5 bg-border" />
        <div
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-white shadow"
          style={{ insetInlineStart: "15%" }}
        >
          🐱
        </div>
        <div
          className="numline-dot absolute top-14 -translate-x-1/2 text-xs text-muted"
          style={{ insetInlineStart: "15%" }}
        >
          cat
        </div>
        <div
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-white shadow"
          style={{ insetInlineStart: dogPosition }}
        >
          🐶
        </div>
        <div
          className="numline-dot absolute top-14 -translate-x-1/2 text-xs text-muted"
          style={{ insetInlineStart: dogPosition }}
        >
          dog
        </div>
      </div>

      <button
        type="button"
        onClick={() => setTrained((prev) => !prev)}
        className="mt-2 cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
      >
        {trained
          ? "برگردوندن به حالت قبل از آموزش"
          : "دیدن تأثیر این جمله‌ها روی embedding"}
      </button>

      <p
        aria-live="polite"
        className="mt-3 text-[0.9rem] leading-relaxed text-ink"
      >
        {trained
          ? "بعد از دیدن این جمله‌ها، چون cat و dog همیشه در جایگاه‌های مشابهی ظاهر شدن، Vector شون به هم نزدیک‌تر شده."
          : "قبل از دیدن این جمله‌ها، فرض کن cat و dog در فضای مدل کاملاً از هم دور بودن."}
      </p>
    </div>
  );
}
