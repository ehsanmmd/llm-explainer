"use client";

import { useState } from "react";
import { CTX_NAME_INDEX, CTX_WORDS } from "@/lib/content";

export function ContextWindowDemo() {
  const [size, setSize] = useState(10);
  const firstVisible = CTX_WORDS.length - size;
  const nameVisible = CTX_NAME_INDEX >= firstVisible;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        مکالمه‌ای که به مدل داده شده (آخرین توکن، سمت چپه)
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-live="polite">
        {CTX_WORDS.map((word, index) => {
          const isVisible = index >= firstVisible;
          const isName = index === CTX_NAME_INDEX;
          return (
            <span
              key={`${index}-${word}`}
              className={`token-chip ${
                isVisible
                  ? "bg-tok2 text-ink"
                  : "border-dashed bg-transparent text-muted line-through decoration-border-strong"
              } ${isName ? "font-bold outline-2 outline-accent" : ""}`}
            >
              {word}
            </span>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <label
          htmlFor="ctxSlider"
          className="text-[0.88rem] font-semibold text-ink"
        >
          اندازهٔ پنجره: <span className="text-accent">{size}</span> توکن
        </label>
        <span className="text-[0.75rem] text-muted">
          {size} / {CTX_WORDS.length}
        </span>
      </div>
      <input
        id="ctxSlider"
        type="range"
        min={4}
        max={CTX_WORDS.length}
        value={size}
        onChange={(event) => setSize(Number(event.target.value))}
        className="mt-2 w-full cursor-pointer"
        style={{ accentColor: "var(--accent)" }}
      />

      <p
        aria-live="polite"
        className="mt-3 text-center text-[0.9rem] leading-loose text-ink"
      >
        {nameVisible ? (
          <>
            کلمهٔ «سارا» تو پنجره‌ست. مدل می‌تونه به سؤال «اسم من چی بود؟»
            جواب بده.
          </>
        ) : (
          <>
            کلمهٔ «سارا» بیرون پنجره افتاده. مدل هیچ اطلاعاتی ازش نداره و فقط
            می‌تونه حدس بزنه، یا بگه که نمی‌دونه.
          </>
        )}
      </p>
    </div>
  );
}
