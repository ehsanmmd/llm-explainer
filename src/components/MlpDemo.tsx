"use client";

import { useState } from "react";
import { SimulationNote } from "./ui";

type Stage = {
  label: string;
  title: string;
  description: string;
  bars: number[];
  active: boolean[];
};

const STAGES: Stage[] = [
  {
    label: "ورودی",
    title: "بازنمایی بعد از Attention",
    description:
      "این همون Vector ایه که Attention برای هر توکن ساخته؛ یه لیست از عددها که توش اطلاعات کلمه‌های مرتبط جمع شده.",
    bars: [0.25, 0.75, 0.15, 0.55],
    active: [true, true, true, true],
  },
  {
    label: "بزرگ‌تر",
    title: "لایهٔ بزرگ‌تر (Expand)",
    description:
      "MLP اول Vector رو می‌بره تو یه فضای بزرگ‌تر؛ مثلاً از ۴۰۹۶ عدد به ۱۶۳۸۴ عدد. اینجا مدل می‌تونه ترکیب‌های بیشتری از ویژگی‌ها رو بررسی کنه.",
    bars: [0.1, 0.7, 0.3, 0.9, 0.2, 0.5, 0.4, 0.8],
    active: [true, true, true, true, true, true, true, true],
  },
  {
    label: "غیرخطی",
    title: "غیرخطی‌سازی (Activation)",
    description:
      "یه تابع غیرخطی مثل ReLU یا GELU بعضی عددها رو صفر یا کوچیک می‌کنه و بعضی رو نگه می‌داره. بدون این مرحله، چند لایهٔ خطی در عمل می‌شدن یه لایهٔ ساده و مدل نمی‌تونست الگوهای پیچیده یاد بگیره.",
    bars: [0, 0.7, 0, 0.9, 0, 0.5, 0.4, 0.8],
    active: [false, true, false, true, false, true, true, true],
  },
  {
    label: "خروجی",
    title: "برگشت به اندازهٔ اول (Compress)",
    description:
      "حالا دوباره به اندازهٔ اول برمی‌گردیم، ولی این بار یه بازنمایی جدید داریم که ویژگی‌های مفیدتر توش پررنگ‌تر شده. این می‌ره به لایهٔ بعدی ترنسفورمر.",
    bars: [0.35, 0.9, 0.2, 0.7],
    active: [true, true, true, true],
  },
];

export function MlpDemo() {
  const [stageIndex, setStageIndex] = useState(0);
  const stage = STAGES[stageIndex];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="مراحل MLP"
      >
        {STAGES.map((item, index) => {
          const isActive = index === stageIndex;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setStageIndex(index)}
              aria-pressed={isActive}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              {index + 1}. {item.label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-border bg-surface-2 px-4 py-3"
      >
        <p className="text-[0.9rem] font-semibold text-ink">{stage.title}</p>
        <p className="mt-1 text-[0.88rem] leading-loose text-muted">
          {stage.description}
        </p>
      </div>

      <div
        dir="ltr"
        aria-hidden
        className="mx-auto mt-5 flex h-28 max-w-md items-end justify-center gap-1.5"
      >
        {stage.bars.map((value, index) => (
          <div key={index} className="flex h-full w-6 items-end">
            <div
              className={`w-full rounded-t-md transition-all duration-500 ${
                stage.active[index] ? "bg-accent" : "bg-border-strong"
              }`}
              style={{
                height: `${
                  stage.active[index] ? Math.max(8, value * 100) : 8
                }%`,
              }}
            />
          </div>
        ))}
      </div>

      <SimulationNote className="mt-4">
        این عددها و میله‌ها فقط برای دیدن شکل کارن؛ نه خروجی مدل واقعی.
      </SimulationNote>
    </div>
  );
}
