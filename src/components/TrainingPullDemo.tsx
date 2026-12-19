"use client";

import { useState } from "react";
import { formatNumber, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

const TRAIN_STEPS: Record<
  Lang,
  readonly { label: string; distance: number; note: string }[]
> = {
  fa: [
    {
      label: "قبل از آموزش",
      distance: 72,
      note: "قبل از آموزش: cat و dog تو فضای vector از هم دورن؛ مدل هنوز نمی دونه جایگاهشون تو جمله ها شبیه همه.",
    },
    {
      label: "دور ۱",
      distance: 56,
      note: "دور ۱: مدل اولین بار دید cat و dog تو جمله های مشابه (کنار eats و sleeps) ظاهر می شن؛ ذره ای به هم نزدیک شدن.",
    },
    {
      label: "دور ۲",
      distance: 40,
      note: "دور ۲: با دیدن جمله های بیشتر، جایگاه های مشترک پررنگ تر شد و فاصله شون بازم کمتر شد.",
    },
    {
      label: "دور ۳",
      distance: 26,
      note: "دور ۳: حالا مدل کم کم «رفتار مشابه» رو گرفته؛ Vectorها دارن به هم نزدیک تر می شن.",
    },
    {
      label: "دور ۴",
      distance: 13,
      note: "دور ۴: بعد از کلی جمله، چون cat و dog همیشه کنار کلمات مشابه اومدن، Vectorشون به هم نزدیک شده — بدون این که کسی به مدل گفته باشه هر دو حیوونن.",
    },
  ],
  en: [
    {
      label: "Before training",
      distance: 72,
      note: "Before training: cat and dog are far apart in vector space; the model doesn’t know yet that they show up in similar slots in sentences.",
    },
    {
      label: "Epoch 1",
      distance: 56,
      note: "Epoch 1: the model sees cat and dog for the first time in similar sentences (next to eats and sleeps); they move a tiny bit closer.",
    },
    {
      label: "Epoch 2",
      distance: 40,
      note: "Epoch 2: after seeing more sentences, the shared slots stand out more and the gap shrinks again.",
    },
    {
      label: "Epoch 3",
      distance: 26,
      note: "Epoch 3: now the model is starting to pick up their similar behavior; the vectors are moving closer.",
    },
    {
      label: "Epoch 4",
      distance: 13,
      note: "Epoch 4: after lots of sentences, because cat and dog always showed up next to similar words, their vectors ended up close — without anyone telling the model they’re both animals.",
    },
  ],
};

const SENTENCES = [
  ["The ", "cat", "eats", " fish."],
  ["The ", "cat", "sleeps", " on the sofa."],
  ["The ", "dog", "eats", " meat."],
  ["The ", "dog", "sleeps", " on the floor."],
] as const;

const MAX_STEP = TRAIN_STEPS.fa.length - 1;
const START_DISTANCE = TRAIN_STEPS.fa[0].distance;
const END_DISTANCE = TRAIN_STEPS.fa[MAX_STEP].distance;

export function TrainingPullDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const steps = TRAIN_STEPS[lang];
  const [step, setStep] = useState(0);
  const current = steps[step];

  const progress =
    (START_DISTANCE - current.distance) / (START_DISTANCE - END_DISTANCE);
  const dogLeft = 86 - progress * 52;
  const distanceWidth = (current.distance / START_DISTANCE) * 100;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        {isFa
          ? "جمله هایی که مدل تو داده می بینه"
          : "Sentences the model sees in the data"}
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
        aria-label={
          isFa ? "نمودار فاصلهٔ cat و dog" : "Distance chart for cat and dog"
        }
      >
        <div className="absolute inset-x-0 top-8 h-0.5 bg-border" />
        <div
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-on-accent shadow"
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
          className="numline-dot absolute top-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-base text-on-accent shadow transition-[left] duration-500 ease-out"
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
          {isFa ? "فاصلهٔ cat و dog" : "Distance between cat and dog"}
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
            style={{ width: `${distanceWidth}%` }}
          />
        </div>
        <span className="w-8 shrink-0 text-end text-sm font-bold text-ink">
          {formatNumber(current.distance, lang)}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-surface-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="training-pull-epoch"
            className="text-[0.84rem] font-semibold text-ink"
          >
            {isFa ? "دور آموزش: " : "Training epoch: "}
            {current.label}
          </label>
          <span className="text-[0.72rem] text-muted">
            {isFa
              ? `${formatNumber(step, lang)} از ${formatNumber(MAX_STEP, lang)}`
              : `${formatNumber(step, lang)} of ${formatNumber(MAX_STEP, lang)}`}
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
          <span>{isFa ? "قبل از آموزش" : "Before training"}</span>
          <span>{isFa ? "بعد از چند دور" : "After a few epochs"}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStep((prev) => Math.min(prev + 1, MAX_STEP))}
            disabled={step === MAX_STEP}
            className="min-h-9 cursor-pointer rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border"
          >
            {isFa ? "یه دور آموزش بده" : "Run one training epoch"}
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            disabled={step === 0}
            className="min-h-9 cursor-pointer rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border"
          >
            {isFa ? "شروع از اول" : "Start over"}
          </button>
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-[0.9rem] leading-loose text-ink"
      >
        {current.note}
      </p>

      <SimulationNote className="mt-3" lang={lang}>
        {isFa
          ? "فاصله ها و حرکت نقطه ها نمونهٔ ساده شده ان؛ هدف فقط نشون دادن اینه که دیدن جمله های مشابه، Vectorها رو کم کم به هم نزدیک می کنه."
          : "The distances and moving dots are simplified samples; the goal is just to show that seeing similar sentences slowly pulls the vectors closer together."}
      </SimulationNote>
    </div>
  );
}
