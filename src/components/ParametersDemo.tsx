"use client";

import { useState } from "react";

const MODELS = [
  { label: "1B", params: 1e9 },
  { label: "7B", params: 7e9 },
  { label: "13B", params: 13e9 },
  { label: "70B", params: 70e9 },
  { label: "405B", params: 405e9 },
] as const;

const PRECISIONS = [
  { label: "FP32", bytes: 4, note: "دقیق‌ترین، پرمصرف‌ترین" },
  { label: "FP16 / BF16", bytes: 2, note: "رایج‌ترین برای اجرا" },
  { label: "INT8", bytes: 1, note: "فشرده‌تر، با کمی افت دقت" },
  { label: "INT4", bytes: 0.5, note: "خیلی فشرده، افت کیفیت بیشتر" },
] as const;

function formatGb(value: number) {
  if (value >= 100) return Math.round(value).toString();
  return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}

export function ParametersDemo() {
  const [modelIndex, setModelIndex] = useState(1);
  const [precisionIndex, setPrecisionIndex] = useState(1);

  const model = MODELS[modelIndex];
  const precision = PRECISIONS[precisionIndex];
  const sizeGb = (model.params * precision.bytes) / 1e9;
  const gpus80 = Math.ceil(sizeGb / 80);
  const memoryTargets = [
    { label: "۸ گیگ", gb: 8 },
    { label: "۲۴ گیگ", gb: 24 },
    { label: "۸۰ گیگ", gb: 80 },
  ];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        ماشین‌حساب حافظه: این مدل چقدر جا می‌گیره؟
      </p>

      <div className="mt-4">
        <p className="mb-2 text-[0.78rem] font-semibold text-muted">
          اندازهٔ مدل (تعداد پارامترها)
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="انتخاب اندازهٔ مدل"
        >
          {MODELS.map((item, index) => {
            const isActive = index === modelIndex;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setModelIndex(index)}
                aria-pressed={isActive}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface-2 text-ink hover:border-accent"
                }`}
              >
                <span dir="ltr">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-[0.78rem] font-semibold text-muted">
          دقت ذخیره‌سازی هر پارامتر
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="انتخاب دقت ذخیره‌سازی"
        >
          {PRECISIONS.map((item, index) => {
            const isActive = index === precisionIndex;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setPrecisionIndex(index)}
                aria-pressed={isActive}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface-2 text-ink hover:border-accent"
                }`}
              >
                <span dir="ltr">{item.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
          {precision.note}
        </p>
      </div>

      <div
        aria-live="polite"
        className="mt-5 rounded-xl border border-accent/30 bg-accent-soft/50 px-4 py-4"
      >
        <p className="text-[0.78rem] font-semibold text-accent">
          حافظهٔ لازم برای وزن‌های مدل
        </p>
        <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
          <span dir="ltr">{formatGb(sizeGb)}</span>{" "}
          <span className="text-base font-bold">گیگابایت</span>
        </p>
        <p className="mt-1 text-[0.76rem] text-muted">
          <span dir="ltr">{model.label}</span> پارامتر ×{" "}
          <span dir="ltr">{precision.bytes}</span> بایت برای هر پارامتر
        </p>
        <p className="mt-2 text-[0.82rem] leading-loose text-muted">
          تقریباً معادل{" "}
          <strong className="font-bold text-ink">
            {gpus80 === 1 ? "یک کارت" : `${gpus80} کارت`} GPU ۸۰ گیگابایتی
          </strong>{" "}
          — فقط برای نگه داشتن وزن‌ها.
        </p>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {memoryTargets.map((target) => {
          const fits = sizeGb <= target.gb;
          return (
            <div
              key={target.label}
              className="rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-[0.8rem]"
            >
              <p className="font-semibold text-ink">
                روی حافظهٔ {target.label}
              </p>
              <p
                className={`mt-1 ${
                  fits ? "text-accent" : "text-muted"
                }`}
              >
                {fits ? "وزن‌ها جا می‌شن" : "وزن‌ها جا نمی‌شن"}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-4 rounded-lg bg-surface-2 px-3 py-2 text-[0.78rem] leading-loose text-muted">
        <span className="me-1.5 rounded-full bg-surface px-2 py-0.5 text-[0.68rem] font-bold text-muted">
          محاسبهٔ تقریبی
        </span>
        فقط حجم خود وزن‌ها حساب شده. برای اجرای واقعی، حافظهٔ بیشتری هم برای KV
        cache، محاسبات میانی و خروجی لازمه. موقع training هم چون gradient و
        وضعیت optimizer هم نگه داشته می‌شن، حافظه چند برابر می‌شه.
      </p>
    </div>
  );
}
