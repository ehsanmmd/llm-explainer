"use client";

import { useState } from "react";
import { BarRow, SimulationNote } from "./ui";

const TOKENS = [
  { raw: "I", display: "I", id: 40 },
  { raw: " love", display: "·love", id: 3047 },
  { raw: " programming", display: "·programming", id: 23238 },
] as const;

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

function toFa(value: number) {
  return String(value).replace(
    /\d/g,
    (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit,
  );
}
const VECTORS = [
  "[0.12, −0.04, …]",
  "[−0.31, 0.08, …]",
  "[0.44, 0.17, …]",
] as const;

const LOGITS = [
  { token: "because", score: 8.2 },
  { token: "to", score: 3.1 },
  { token: "in", score: 2.4 },
  { token: "it", score: 1.8 },
] as const;

const PROBABILITIES = [
  { token: "because", pct: 72, ltr: true },
  { token: "to", pct: 11, ltr: true },
  { token: "in", pct: 8, ltr: true },
  { token: "it", pct: 5, ltr: true },
  { token: "بقیهٔ واژگان", pct: 4, ltr: false },
] as const;

const STEPS = [
  {
    id: "text",
    title: "متن ورودی",
    description:
      "همه‌چیز از یه متن شروع می‌شه: چیزی که کاربر نوشته یا بخشی از مکالمه که تا الان داریم.",
  },
  {
    id: "tokens",
    title: "توکنایزر: متن به تکه‌ها",
    description:
      "توکنایزر متن رو به تکه‌های کوچیک‌تر می‌شکنه. متن I love programming تو توکنایزر واقعی o200k_base می‌شه سه توکن: I، « love» و « programming». دقت کن فاصلهٔ قبل از کلمه هم جزو همون توکنه (اینجا با · نشونش دادیم).",
  },
  {
    id: "ids",
    title: "ID هر توکن",
    description:
      "به هر توکن یه عدد (ID) داده می‌شه. این عدد آدرس یه ردیف تو جدول بزرگ embedding ه؛ خودش معنی نداره.",
  },
  {
    id: "embedding",
    title: "Embedding: ID به Vector",
    description:
      "مدل ID هر توکن رو به یه Vector از عددها تبدیل می‌کنه. این Vector همون بازنمایی اولیهٔ توکنه که معنی و ویژگی‌هاش رو تو فضای عددی نشون می‌ده. ابعاد واقعی معمولاً چند هزاره؛ اینجا فقط چند عدد نمونه دیدی.",
  },
  {
    id: "transformer",
    title: "موقعیت + لایه‌های ترنسفورمر",
    description:
      "به هر Vector اطلاعات موقعیت اضافه می‌شه تا ترتیب کلمه‌ها معلوم باشه. بعد همه از چندین لایهٔ Attention و MLP رد می‌شن؛ هر توکن اطلاعات کلمه‌های مرتبط رو جمع می‌کنه و بازنماییش غنی‌تر می‌شه.",
  },
  {
    id: "logits",
    title: "Logits: امتیاز خام توکن بعدی",
    description:
      "حالا از بازنمایی آخرین توکن، مدل برای همهٔ توکن‌های ممکن واژگان یه امتیاز خام می‌سازه به اسم logits. این امتیازها هنوز احتمال نیستن و لازم نیست جمع‌شون ۱۰۰ بشه.",
  },
  {
    id: "softmax",
    title: "Softmax: امتیاز به احتمال",
    description:
      "softmax این امتیازهای خام رو به احتمال تبدیل می‌کنه: همه بین ۰ و ۱ می‌شن و جمع‌شون دقیقاً ۱ (یا ۱۰۰٪) می‌شه. حالا مدل می‌تونه بگه هر توکن چقدر شانس داره توکن بعدی باشه.",
  },
  {
    id: "next",
    title: "انتخاب توکن بعدی",
    description:
      "مدل از روی این توزیع احتمال یه توکن انتخاب می‌کنه؛ معمولاً با نمونه‌گیری، پس همیشه لزوماً بالاترین احتمال انتخاب نمی‌شه. اینجا فرض می‌کنیم because انتخاب می‌شه و به متن اضافه می‌شه.",
  },
  {
    id: "loop",
    title: "همین حلقه دوباره تکرار می‌شه",
    description:
      "حالا کل متن جدید دوباره از مرحلهٔ ۱ می‌ره: توکنایز، embedding، ترنسفورمر، logits، softmax و انتخاب توکن بعدی. این کار تا وقتی مدل یه توکن پایان (یا محدودیت طول) بزنه ادامه پیدا می‌کنه.",
  },
] as const;

type StepId = (typeof STEPS)[number]["id"];

function StepVisual({ id }: { id: StepId }) {
  if (id === "text") {
    return (
      <div
        dir="ltr"
        className="rounded-lg border border-border bg-surface px-4 py-3 text-center font-mono text-[0.95rem] text-ink"
      >
        I love programming
      </div>
    );
  }

  if (id === "tokens") {
    return (
      <div>
        <div dir="ltr" className="flex flex-wrap justify-center gap-2">
          {TOKENS.map((token, index) => (
            <span
              key={token.raw}
              className={`rounded-lg px-3 py-1.5 font-mono text-[0.88rem] font-semibold text-ink ${
                index === 0 ? "bg-tok1" : index === 1 ? "bg-tok2" : "bg-tok3"
              }`}
            >
              {token.display}
            </span>
          ))}
        </div>
        <p className="mt-2 text-center text-[0.78rem] leading-relaxed text-muted">
          فاصلهٔ قبل از کلمه جزو همون توکنه؛ با · نشونش دادیم.
        </p>
      </div>
    );
  }

  if (id === "ids") {
    return (
      <div className="grid gap-2 sm:grid-cols-3">
        {TOKENS.map((token) => (
          <div
            key={token.raw}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-center"
          >
            <span
              dir="ltr"
              className="block font-mono text-[0.82rem] text-ink"
            >
              {token.display}
            </span>
            <span className="mt-1 block text-[0.68rem] text-muted">ID</span>
            <span
              dir="ltr"
              className="block font-mono text-base font-bold text-accent"
            >
              {token.id}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (id === "embedding") {
    return (
      <div className="grid gap-2 sm:grid-cols-3">
        {TOKENS.map((token, index) => (
          <div
            key={token.raw}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-center"
          >
            <span
              dir="ltr"
              className="block font-mono text-[0.82rem] text-ink"
            >
              {token.display}
            </span>
            <span
              dir="ltr"
              className="mt-1.5 block font-mono text-[0.72rem] text-muted"
            >
              {VECTORS[index]}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (id === "transformer") {
    return (
      <div>
        <div dir="ltr" className="flex flex-wrap justify-center gap-2">
          {TOKENS.map((token, index) => (
            <span
              key={token.raw}
              className="inline-flex items-center gap-2 rounded-lg bg-tok3 px-3 py-1.5 font-mono text-[0.85rem] font-semibold text-ink"
            >
              {token.display}
              <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold text-white">
                {index + 1}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-3 text-center text-[0.78rem] leading-relaxed text-muted">
          + اطلاعات موقعیت ← چندین لایه Attention و MLP ← بازنمایی نهایی هر
          توکن
        </p>
      </div>
    );
  }

  if (id === "logits") {
    const maxScore = Math.max(...LOGITS.map((item) => item.score));
    return (
      <div className="flex flex-col gap-2">
        {LOGITS.map((item) => (
          <div
            key={item.token}
            className="relative flex items-center justify-between overflow-hidden rounded-lg border border-border bg-surface px-3 py-2"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 start-0 bg-tok3"
              style={{ width: `${(item.score / maxScore) * 100}%` }}
            />
            <span
              dir="ltr"
              className="relative z-10 font-mono text-[0.85rem] text-ink"
            >
              {item.token}
            </span>
            <span
              dir="ltr"
              className="relative z-10 font-mono text-xs text-muted"
            >
              {item.score.toFixed(1)}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (id === "softmax") {
    return (
      <div className="flex flex-col gap-2">
        {PROBABILITIES.map((item) => (
          <BarRow
            key={item.token}
            pct={item.pct}
            label={
              item.ltr ? (
                <span dir="ltr" className="font-medium">
                  {item.token}
                </span>
              ) : (
                <span className="text-muted">{item.token}</span>
              )
            }
          />
        ))}
      </div>
    );
  }

  if (id === "next") {
    return (
      <div
        dir="ltr"
        className="rounded-lg border border-border bg-surface px-4 py-3 text-center font-mono text-[0.95rem] text-ink"
      >
        I love programming{" "}
        <mark className="rounded bg-accent-soft px-1.5 font-bold text-accent">
          because
        </mark>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        dir="ltr"
        className="rounded-lg border border-border bg-surface px-4 py-3 text-center font-mono text-[0.9rem] text-ink"
      >
        I love programming because …
      </div>
      <span aria-hidden className="text-2xl leading-none text-accent">
        ↻
      </span>
      <p className="text-center text-[0.78rem] text-muted">
        همین متن جدید دوباره از مرحلهٔ ۱ می‌ره
      </p>
    </div>
  );
}

export function PipelineTrace() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  return (
    <div>
      <p className="text-[0.82rem] font-semibold text-muted">
        یه مثال رو مرحله به مرحله دنبال کن
      </p>

      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-label="مراحل پردازش متن"
      >
        {STEPS.map((item, index) => {
          const isActive = index === stepIndex;
          const isDone = index < stepIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStepIndex(index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`مرحله ${toFa(index + 1)}: ${item.title}`}
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                isActive
                  ? "border-accent bg-accent text-white"
                  : isDone
                    ? "border-accent/30 bg-accent-soft text-accent"
                    : "border-border bg-surface-2 text-muted hover:border-accent"
              }`}
            >
              {toFa(index + 1)}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-border bg-surface-2 px-4 py-4"
      >
        <p className="text-[0.72rem] font-bold text-accent">
          مرحله {toFa(stepIndex + 1)} از {toFa(STEPS.length)}
        </p>
        <p className="mt-1 text-[0.98rem] font-extrabold text-ink">
          {step.title}
        </p>

        <div className="mt-3">
          <StepVisual id={step.id} />
        </div>

        <p className="mt-3 text-[0.88rem] leading-loose text-muted">
          {step.description}
        </p>
      </div>

      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() =>
            setStepIndex((prev) =>
              prev === STEPS.length - 1 ? 0 : prev + 1,
            )
          }
          className="min-h-11 cursor-pointer rounded-full border border-accent bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          {isLast ? "از اول شروع کن" : "قدم بعدی"}
        </button>
      </div>

      <SimulationNote className="mt-4">
        متن و IDهای این مسیر از توکنایزر واقعی o200k_base هستن؛ ولی بردارهای
        embedding، عددهای logits و احتمال‌ها نمونه‌ان و از یه مدل واقعی نیومدن؛
        فقط می‌خوان نشون بدن هر مرحله چه کاری انجام می‌ده.
      </SimulationNote>
    </div>
  );
}
