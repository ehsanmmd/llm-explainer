"use client";

import { useState } from "react";
import { toFa } from "@/lib/format";
import { SimulationNote } from "./ui";

const TRAIN_STEPS = [
  {
    label: "قبل از آموزش",
    distance: 72,
    note: "قبل از آموزش: cat و dog تو فضای vector از هم دورن؛ مدل هنوز نمی‌دونه جایگاهشون تو جمله‌ها شبیه همه.",
  },
  {
    label: "دور ۱",
    distance: 56,
    note: "دور ۱: مدل اولین بار دید cat و dog تو جمله‌های مشابه (کنار eats و sleeps) ظاهر می‌شن؛ ذره‌ای به هم نزدیک شدن.",
  },
  {
    label: "دور ۲",
    distance: 40,
    note: "دور ۲: با دیدن جمله‌های بیشتر، جایگاه‌های مشترک پررنگ‌تر شد و فاصله‌شون بازم کمتر شد.",
  },
  {
    label: "دور ۳",
    distance: 26,
    note: "دور ۳: حالا مدل کم‌کم «رفتار مشابه» رو گرفته؛ Vectorها دارن به هم نزدیک‌تر می‌شن.",
  },
  {
    label: "دور ۴",
    distance: 13,
    note: "دور ۴: بعد از کلی جمله، چون cat و dog همیشه کنار کلمات مشابه اومدن، Vectorشون به هم نزدیک شده — بدون این که کسی به مدل گفته باشه هر دو حیوونن.",
  },
] as const;

const SENTENCES = [
  ["The ", "cat", "eats", " fish."],
  ["The ", "cat", "sleeps", " on the sofa."],
  ["The ", "dog", "eats", " meat."],
  ["The ", "dog", "sleeps", " on the floor."],
] as const;

const MAX_STEP = TRAIN_STEPS.length - 1;
const START_DISTANCE = TRAIN_STEPS[0].distance;
const END_DISTANCE = TRAIN_STEPS[MAX_STEP].distance;

export function TrainingPullDemo() {
  const [step, setStep] = useState(0);
  const current = TRAIN_STEPS[step];

  const progress =
    (START_DISTANCE - current.distance) / (START_DISTANCE - END_DISTANCE);
  const dogLeft = 86 - progress * 52;
  const distanceWidth = (current.distance / START_DISTANCE) * 100;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        جمله‌هایی که مدل تو داده می‌بینه
      </p>

      <div className="mt-3 divide-y divide-dashed divide-border">
        {SENTENCES.map(([before, animal, verb, after]) => (
          <div
            key={animal + verb + after}
            dir="ltr"
            className="py-2 text-start text-[0.95rem] leading-loose text-ink"
          >
            {before}
            <mark className="rounded bg-tok1 px-1 text-ink">{animal}</mark>{" "}
            <mark className="rounded bg-tok3 px-1 text-ink">{verb}</mark>
            {after}
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="relative mt-5 h-24"
        aria-label="نمودار فاصلهٔ cat و dog"
      >
        <div className="absolute inset-x-0 top-8 h-0.5 bg-border" />
        <div
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-white shadow"
          style={{ left: "16%" }}
        >
          🐱
        </div>
        <div
          className="numline-dot absolute top-14 -translate-x-1/2 text-xs text-muted"
          style={{ left: "16%" }}
        >
          cat
        </div>
        <div
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-white shadow transition-[left] duration-500 ease-out"
          style={{ left: `${dogLeft}%` }}
        >
          🐶
        </div>
        <div
          className="numline-dot absolute top-14 -translate-x-1/2 text-xs text-muted transition-[left] duration-500 ease-out"
          style={{ left: `${dogLeft}%` }}
        >
          dog
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3">
        <span className="shrink-0 text-[0.78rem] font-semibold text-muted">
          فاصلهٔ cat و dog
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
            style={{ width: `${distanceWidth}%` }}
          />
        </div>
        <span className="w-8 shrink-0 text-end text-sm font-bold text-ink">
          {toFa(current.distance)}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-surface-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="training-pull-epoch"
            className="text-[0.84rem] font-semibold text-ink"
          >
            دور آموزش: {current.label}
          </label>
          <span className="text-[0.72rem] text-muted">
            {toFa(step)} از {toFa(MAX_STEP)}
          </span>
        </div>
        <input
          id="training-pull-epoch"
          type="range"
          min={0}
          max={MAX_STEP}
          step={1}
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
          aria-valuetext={current.label}
          className="mt-2 w-full cursor-pointer"
          style={{ accentColor: "var(--accent)" }}
        />
        <div className="mt-1 flex justify-between text-[0.68rem] text-muted">
          <span>قبل از آموزش</span>
          <span>بعد از چند دور</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStep((prev) => Math.min(prev + 1, MAX_STEP))}
            disabled={step === MAX_STEP}
            className="min-h-9 cursor-pointer rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border"
          >
            یه دور آموزش بده
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            disabled={step === 0}
            className="min-h-9 cursor-pointer rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border"
          >
            شروع از اول
          </button>
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.9rem] leading-loose text-ink"
      >
        {current.note}
      </p>

      <SimulationNote className="mt-3">
        فاصله‌ها و حرکت نقطه‌ها نمونهٔ ساده‌شده‌ان؛ هدف فقط نشون دادن اینه که
        دیدن جمله‌های مشابه، Vectorها رو کم‌کم به هم نزدیک می‌کنه.
      </SimulationNote>
    </div>
  );
}
