"use client";

import { useState } from "react";

export function PipelineTrace() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="text-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="pipeline-trace"
          className="mt-4 cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          {open ? "مخفی کن" : "یه مثال واقعی رو دنبال کن"}
        </button>
      </div>

      {open && (
        <div
          id="pipeline-trace"
          className="mt-4 divide-y divide-dashed divide-border rounded-xl border border-border bg-surface-2 px-4"
        >
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            متن:{" "}
            <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
              I love programming
            </code>
          </div>
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            توکن‌ها:{" "}
            <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
              [I] [ love] [ programming]
            </code>
          </div>
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            ID هر توکن (عددهای فرضی):{" "}
            <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
              [42] [1837] [9271]
            </code>{" "}
            — هر کدوم آدرس یه ردیف تو جدول embedding ه، و همون ردیف‌ها می‌شن
            Vector هر توکن.
          </div>
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            بعد از Embedding + Transformer: احتمال بالا برای توکن بعدی →{" "}
            <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
              because
            </code>
          </div>
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            متن جدید:{" "}
            <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
              I love programming because
            </code>
          </div>
          <div className="py-2.5 text-[0.92rem] leading-loose text-ink">
            ...و همین حلقه دوباره از اول شروع می‌شه، تا جمله کامل بشه.
          </div>
        </div>
      )}
    </div>
  );
}
