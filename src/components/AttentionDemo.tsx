"use client";

import { useState } from "react";
import { ATTN_WEIGHTS } from "@/lib/content";
import { BarRow } from "./ui";

export function AttentionDemo() {
  const [shown, setShown] = useState(false);

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div
        dir="ltr"
        className="rounded-xl border border-border bg-surface-2 px-4 py-3 text-start text-[1.08rem] leading-loose text-ink"
      >
        The animal didn&apos;t cross the street because{" "}
        <button
          type="button"
          onClick={() => setShown((prev) => !prev)}
          aria-expanded={shown}
          aria-controls="attn-bars"
          className="cursor-pointer border-0 bg-transparent p-0 font-sans text-[1.08rem] font-bold text-accent underline decoration-dotted underline-offset-4"
        >
          it
        </button>{" "}
        was tired.
      </div>

      <p className="mt-3 text-[0.88rem] leading-loose text-muted">
        روی کلمهٔ <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em]">it</code>{" "}
        کلیک کن تا ببینی مدل برای فهمیدن این که «it» به چی اشاره داره، چقدر
        به هر کلمهٔ دیگهٔ جمله توجه می‌کنه.
      </p>

      {shown && (
        <div
          id="attn-bars"
          aria-live="polite"
          className="mt-3 flex flex-col gap-2"
        >
          {ATTN_WEIGHTS.map((item) => (
            <BarRow
              key={item.word}
              pct={item.pct}
              label={
                <span dir="ltr" className="font-medium">
                  {item.word}
                </span>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
