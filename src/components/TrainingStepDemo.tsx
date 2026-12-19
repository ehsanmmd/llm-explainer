"use client";

import { useState } from "react";
import { BarRow, SimulationNote } from "./ui";

const CANDIDATES = ["mat", "dog", "banana", "car"] as const;
const TARGET = "mat";

function lossFromProbability(pct: number) {
  return -Math.log(Math.max(pct, 1) / 100);
}

function deltaLabel(isTarget: boolean, delta: number) {
  if (delta === 0) return "بدون تغییر";
  const wentUp = isTarget ? delta > 0 : delta < 0;
  return wentUp ? "↑ بیشتر شد" : "↓ کمتر شد";
}

export function TrainingStepDemo() {
  const [targetPct, setTargetPct] = useState(25);
  const [steps, setSteps] = useState(0);
  const [learningRate, setLearningRate] = useState(0.2);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [lastLoss, setLastLoss] = useState<number | null>(null);

  const otherPct = (100 - targetPct) / 3;
  const loss = lossFromProbability(targetPct);
  const lossChange = lastLoss === null ? null : loss - lastLoss;
  const topPct = Math.max(targetPct, otherPct);
  const topWord = targetPct >= otherPct ? TARGET : "یکی از گزینه‌های دیگه";

  const rows = CANDIDATES.map((word) => ({
    word,
    pct: word === TARGET ? targetPct : otherPct,
    isTarget: word === TARGET,
  }));

  let status: string;
  if (steps === 0) {
    status =
      "مدل هنوز چیزی یاد نگرفته؛ هر چهار گزینه تقریباً ۲۵٪ شانس دارن و loss بالاست.";
  } else if (lastDelta !== null && lastLoss !== null) {
    const direction =
      lastDelta > 0
        ? "رفت بالا"
        : lastDelta < 0
          ? "رفت پایین"
          : "تغییر نکرد";
    const lossDirection =
      lossChange !== null && lossChange < 0
        ? "کم شد"
        : lossChange === 0
          ? "تغییر نکرد"
          : "رفت بالا";
    status = `قدم ${steps}: احتمال «mat» ${direction} و loss ${lossDirection}. gradient گفت احتمال جواب درست باید بیشتر بشه و بقیه کمتر.`;
  } else {
    status = "یه قدم آموزش بزن تا ببینی loss چطور کم می‌شه.";
  }

  if (targetPct >= 90) {
    status = `بعد از ${steps} قدم، مدل تقریباً مطمئنه که جواب «mat» ه. تو واقعیت برای رسیدن به اینجا میلیاردها قدم و حجم عظیمی از داده لازمه.`;
  }

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface-2 px-4 py-3">
          <p className="text-[0.72rem] font-bold text-muted">پیش‌بینی مدل</p>
          <p className="mt-1 text-[0.95rem] font-semibold text-ink">
            {steps === 0 ? "هنوز مطمئن نیست" : `«${topWord}» با ${Math.round(topPct)}٪`}
          </p>
        </div>
        <div className="rounded-xl border border-accent/30 bg-accent-soft/60 px-4 py-3">
          <p className="text-[0.72rem] font-bold text-accent">جواب درست</p>
          <p className="mt-1 text-[0.95rem] font-semibold text-ink" dir="ltr">
            mat
          </p>
        </div>
      </div>

      <p className="mt-5 mb-3 text-[0.9rem] font-semibold text-ink">
        مدل برای توکن بعدی چه احتمالی می‌ده؟
      </p>

      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <BarRow
            key={row.word}
            pct={Math.round(row.pct)}
            label={
              <span className="flex flex-wrap items-center gap-2">
                <span dir="ltr" className="font-medium">
                  {row.word}
                </span>
                {row.isTarget && (
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.68rem] font-bold text-accent">
                    جواب درست
                  </span>
                )}
                {steps > 0 && lastDelta !== null && (
                  <span className="text-[0.72rem] text-muted">
                    {deltaLabel(row.isTarget, lastDelta)}
                  </span>
                )}
              </span>
            }
          />
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface-2 px-4 py-3">
          <p className="text-[0.72rem] font-bold text-muted">Loss</p>
          <p className="mt-1 text-lg font-extrabold text-ink" dir="ltr">
            {loss.toFixed(2)}
          </p>
          <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">
            فاصلهٔ پیش‌بینی از جواب درست؛ هرچی کمتر، بهتر.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface-2 px-4 py-3">
          <p className="text-[0.72rem] font-bold text-muted">Gradient</p>
          <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">
            جهت اصلاح وزن‌ها: احتمال <b dir="ltr">mat</b> بره بالا، بقیه بیان
            پایین.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="learning-rate"
            className="text-[0.82rem] font-semibold text-ink"
          >
            اندازهٔ هر قدم (learning rate)
          </label>
          <span
            dir="ltr"
            className="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted"
          >
            {learningRate.toFixed(2)}
          </span>
        </div>
        <input
          id="learning-rate"
          type="range"
          min="0.05"
          max="0.5"
          step="0.05"
          value={learningRate}
          onChange={(event) => setLearningRate(Number(event.target.value))}
          className="mt-3 w-full accent-[var(--accent)]"
        />
        <div className="mt-1 flex justify-between text-[0.72rem] text-muted">
          <span>قدم‌های کوچیک و محافظه‌کار</span>
          <span>قدم‌های بزرگ و پرشتاب</span>
        </div>
        <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
          خیلی کوچیک یعنی یادگیری کند؛ خیلی بزرگ یعنی ممکنه از جواب درست بپره و
          ناپایدار بشه.
        </p>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            const next = Math.min(
              99,
              targetPct + (100 - targetPct) * learningRate,
            );
            setLastLoss(loss);
            setLastDelta(next - targetPct);
            setTargetPct(next);
            setSteps((prev) => prev + 1);
          }}
          className="min-h-11 cursor-pointer rounded-full border border-accent bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          یه قدم آموزش بزن
        </button>
        <button
          type="button"
          onClick={() => {
            setTargetPct(25);
            setSteps(0);
            setLastDelta(null);
            setLastLoss(null);
          }}
          className="min-h-11 cursor-pointer rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          ریست
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-3 text-center text-[0.88rem] leading-loose text-muted"
      >
        {status}
      </p>

      <SimulationNote className="mt-4">
        این شبیه‌سازی خیلی ساده‌ست. تو واقعیت gradient از مشتق loss نسبت به
        میلیاردها وزن حساب می‌شه و هر قدم، همهٔ پارامترها یه کم تغییر می‌کنن.
      </SimulationNote>
    </div>
  );
}
