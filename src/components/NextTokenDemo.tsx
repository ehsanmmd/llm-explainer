"use client";

import { useState } from "react";
import { PREDICT_CHAINS } from "@/lib/content";

export function NextTokenDemo() {
  const [chainKey, setChainKey] = useState<"fa" | "en">("fa");
  const [state, setState] = useState({
    text: PREDICT_CHAINS.fa.start,
    step: 0,
  });

  const chain = PREDICT_CHAINS[chainKey];
  const done = state.step >= chain.steps.length;
  const options = done ? [] : chain.steps[state.step];

  const startChain = (key: "fa" | "en") => {
    setChainKey(key);
    setState({ text: PREDICT_CHAINS[key].start, step: 0 });
  };

  const choose = (text: string, pct: number) => {
    void pct;
    setState((prev) => ({
      text: prev.text + text,
      step: prev.step + 1,
    }));
  };

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="text-[0.9rem] font-semibold text-ink">
          آزمایش کن: خودت جای مدل، توکن بعدی رو انتخاب کن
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
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              {key === "fa" ? "فارسی" : "English"}
            </button>
          ))}
        </div>
      </div>

      <div
        dir={chain.dir}
        aria-live="polite"
        className="min-h-12 rounded-xl border border-border bg-surface-2 px-4 py-3 text-[1.08rem] leading-loose text-ink"
      >
        {state.text}
      </div>

      <div
        className="mt-3 flex flex-col gap-2"
        role="group"
        aria-label="گزینه‌های توکن بعدی"
      >
        {options.map((option) => (
          <button
            key={option.text}
            type="button"
            onClick={() => choose(option.text, option.pct)}
            className="relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl border border-border bg-surface px-3.5 py-2.5 text-start text-[0.95rem] text-ink transition-colors hover:border-accent"
          >
            <span
              aria-hidden
              className="candidate-fill absolute inset-y-0 start-0 bg-tok3"
              style={{ width: `${option.pct}%` }}
            />
            <span className="relative z-10 font-medium">
              {option.text.trim()}
            </span>
            <span className="relative z-10 shrink-0 text-xs text-muted">
              {option.pct}%
            </span>
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`mt-3 text-sm font-semibold text-accent ${
          done ? "block" : "hidden"
        }`}
      >
        تموم شد — همین جوری، توکن به توکن، یه جملهٔ کامل ساخته شد!
      </div>

      <button
        type="button"
        onClick={() => startChain(chainKey)}
        className="mt-3 cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
      >
        شروع دوباره
      </button>
    </div>
  );
}
