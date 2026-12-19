"use client";

import { useState } from "react";
import { formatNumber, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

type Stage = {
  label: string;
  title: string;
  description: string;
  bars: number[];
  active: boolean[];
};

const STAGES: Record<Lang, readonly Stage[]> = {
  fa: [
    {
      label: "ورودی",
      title: "بازنمایی بعد از Attention",
      description:
        "این همون Vector ایه که Attention برای هر توکن ساخته؛ یه لیست از عددها که توش اطلاعات کلمه های مرتبط جمع شده.",
      bars: [0.25, 0.75, 0.15, 0.55],
      active: [true, true, true, true],
    },
    {
      label: "گسترش",
      title: "گسترش ابعاد (Expand)",
      description:
        "MLP اول ابعاد Vector رو بیشتر می کنه و می بره تو یه فضای بزرگ تر؛ مثلاً از ۴۰۹۶ عدد به ۱۶۳۸۴ عدد. اینجا مدل می تونه ترکیب های بیشتری از ویژگی ها رو بررسی کنه.",
      bars: [0.1, 0.7, 0.3, 0.9, 0.2, 0.5, 0.4, 0.8],
      active: [true, true, true, true, true, true, true, true],
    },
    {
      label: "غیرخطی سازی",
      title: "غیرخطی سازی (Activation)",
      description:
        "خطی یعنی خروجی فقط یه جمع وزن دار از ورودیه (مثل y = Wx + b). غیرخطی سازی یعنی اضافه کردن یه قانون خمیده یا شرطی؛ مثلاً ReLU عددهای منفی رو صفر می کنه و مثبت ها رو رد می کنه — مثل یه کلید روشن/خاموش برای هر ویژگی. بدون این مرحله، چند لایهٔ خطی در عمل می شدن یه لایهٔ ساده و مدل نمی تونست الگوهای پیچیده یاد بگیره.",
      bars: [0, 0.7, 0, 0.9, 0, 0.5, 0.4, 0.8],
      active: [false, true, false, true, false, true, true, true],
    },
    {
      label: "خروجی",
      title: "برگشت به اندازهٔ اول (Compress)",
      description:
        "حالا دوباره به اندازهٔ اول برمی گردیم، ولی این بار یه بازنمایی جدید داریم که ویژگی های مفیدتر توش پررنگ تر شده. این می ره به لایهٔ بعدی ترنسفورمر.",
      bars: [0.35, 0.9, 0.2, 0.7],
      active: [true, true, true, true],
    },
  ],
  en: [
    {
      label: "Input",
      title: "Representation after Attention",
      description:
        "This is the vector Attention built for each token; a list of numbers that has gathered info from related words.",
      bars: [0.25, 0.75, 0.15, 0.55],
      active: [true, true, true, true],
    },
    {
      label: "Expand",
      title: "The bigger layer (Expand)",
      description:
        "First the MLP takes the vector into a bigger space; for example, from 4096 numbers to 16384 numbers. Here the model can consider more combinations of features.",
      bars: [0.1, 0.7, 0.3, 0.9, 0.2, 0.5, 0.4, 0.8],
      active: [true, true, true, true, true, true, true, true],
    },
    {
      label: "Nonlinearity",
      title: "Nonlinearity (Activation)",
      description:
        "Linear means the output is just a weighted sum of the input (like y = Wx + b). Nonlinear means adding a bend or a condition; for example, ReLU zeroes out negative numbers and passes positive ones — like an on/off switch for each feature. Without this step, several linear layers would effectively collapse into one simple layer and the model couldn’t learn complex patterns.",
      bars: [0, 0.7, 0, 0.9, 0, 0.5, 0.4, 0.8],
      active: [false, true, false, true, false, true, true, true],
    },
    {
      label: "Output",
      title: "Back to the original size (Compress)",
      description:
        "Now we go back to the original size, but this time we have a new representation with more useful features amplified. This goes to the next Transformer layer.",
      bars: [0.35, 0.9, 0.2, 0.7],
      active: [true, true, true, true],
    },
  ],
};

export function MlpDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const stages = STAGES[lang];
  const [stageIndex, setStageIndex] = useState(0);
  const stage = stages[stageIndex];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={isFa ? "مراحل MLP" : "MLP stages"}
      >
        {stages.map((item, index) => {
          const isActive = index === stageIndex;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setStageIndex(index)}
              aria-pressed={isActive}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border bg-surface-2 text-ink hover:border-accent"
              }`}
            >
              {formatNumber(index + 1, lang)}. {item.label}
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

      <SimulationNote className="mt-4" lang={lang}>
        {isFa
          ? "این عددها و میله ها فقط برای دیدن شکل کارن؛ نه خروجی مدل واقعی."
          : "These numbers and bars are just to show the shape of the process; they’re not the output of a real model."}
      </SimulationNote>
    </div>
  );
}
