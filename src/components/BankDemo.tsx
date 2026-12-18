"use client";

import { useState } from "react";
import { BANK_SENTENCES } from "@/lib/content";

export function BankDemo() {
  const [index, setIndex] = useState(0);
  const sentence = BANK_SENTENCES[index];
  const parts = sentence.text.split("bank");

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        یک کلمه، دو معنی کاملاً متفاوت
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {BANK_SENTENCES.map((item, itemIndex) => (
          <button
            key={item.text}
            type="button"
            onClick={() => setIndex(itemIndex)}
            aria-pressed={index === itemIndex}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              index === itemIndex
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface-2 text-ink hover:border-accent"
            }`}
          >
            جملهٔ {itemIndex + 1}
          </button>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-3 min-h-12 rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[1.05rem] leading-loose text-ink"
      >
        {parts[0]}
        <mark className="rounded bg-tok1 px-1 text-ink">bank</mark>
        {parts[1]}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="text-sm text-muted">
          معنی کلمهٔ <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">bank</code> اینجا:
        </span>
        <span
          aria-live="polite"
          className="inline-block rounded-full bg-tok2 px-3 py-1 text-[0.86rem] font-semibold text-ink"
        >
          {sentence.meaning}
        </span>
      </div>
    </div>
  );
}
