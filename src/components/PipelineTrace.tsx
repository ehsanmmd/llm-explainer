"use client";

import { useState } from "react";
import { formatNumber, type Lang } from "@/lib/format";
import { BarRow, SimulationNote } from "./ui";

const TOKENS = [
  { raw: "I", display: "I", id: 40 },
  { raw: " love", display: "·love", id: 3047 },
  { raw: " programming", display: "·programming", id: 23238 },
] as const;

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
  { token: "", pct: 4, ltr: false },
] as const;

type Step = {
  id:
    | "text"
    | "tokens"
    | "ids"
    | "embedding"
    | "transformer"
    | "logits"
    | "softmax"
    | "next"
    | "loop";
  title: string;
  description: string;
};

const STEPS: Record<Lang, readonly Step[]> = {
  fa: [
    {
      id: "text",
      title: "متن ورودی",
      description:
        "همه چیز از یه متن شروع می شه: چیزی که کاربر نوشته یا بخشی از مکالمه که تا الان داریم.",
    },
    {
      id: "tokens",
      title: "توکنایزر: متن به تکه ها",
      description:
        "توکنایزر متن رو به تکه های کوچیک تر می شکنه. متن I love programming تو توکنایزر واقعی o200k_base می شه سه توکن: I، « love» و « programming». دقت کن فاصلهٔ قبل از کلمه هم جزو همون توکنه (اینجا با · نشونش دادیم).",
    },
    {
      id: "ids",
      title: "ID هر توکن",
      description:
        "به هر توکن یه عدد (ID) داده می شه. این عدد آدرس یه ردیف تو جدول بزرگ embedding ه؛ خودش معنی نداره.",
    },
    {
      id: "embedding",
      title: "Embedding: ID به Vector",
      description:
        "مدل ID هر توکن رو به یه Vector از عددها تبدیل می کنه. این Vector همون بازنمایی اولیهٔ توکنه که معنی و ویژگی هاش رو تو فضای عددی نشون می ده. ابعاد واقعی معمولاً چند هزاره؛ اینجا فقط چند عدد نمونه دیدی.",
    },
    {
      id: "transformer",
      title: "موقعیت + لایه های ترنسفورمر",
      description:
        "به هر Vector اطلاعات موقعیت اضافه می شه تا ترتیب کلمه ها معلوم باشه. بعد همه از چندین لایهٔ Attention و MLP رد می شن؛ هر توکن اطلاعات کلمه های مرتبط رو جمع می کنه و بازنماییش غنی تر می شه.",
    },
    {
      id: "logits",
      title: "Logits: امتیاز خام توکن بعدی",
      description:
        "حالا از بازنمایی آخرین توکن، مدل برای همهٔ توکن های ممکن واژگان یه امتیاز خام می سازه به اسم logits. این امتیازها هنوز احتمال نیستن و لازم نیست جمع شون ۱۰۰ بشه.",
    },
    {
      id: "softmax",
      title: "Softmax: امتیاز به احتمال",
      description:
        "softmax این امتیازهای خام رو به احتمال تبدیل می کنه: همه بین ۰ و ۱ می شن و جمع شون دقیقاً ۱ (یا ۱۰۰٪) می شه. حالا مدل می تونه بگه هر توکن چقدر شانس داره توکن بعدی باشه.",
    },
    {
      id: "next",
      title: "انتخاب توکن بعدی",
      description:
        "مدل از روی این توزیع احتمال یه توکن انتخاب می کنه؛ معمولاً با نمونه گیری، پس همیشه لزوماً بالاترین احتمال انتخاب نمی شه. اینجا فرض می کنیم because انتخاب می شه و به متن اضافه می شه.",
    },
    {
      id: "loop",
      title: "همین حلقه دوباره تکرار می شه",
      description:
        "حالا کل متن جدید دوباره از مرحلهٔ ۱ می ره: توکنایز، embedding، ترنسفورمر، logits، softmax و انتخاب توکن بعدی. این کار تا وقتی مدل یه توکن پایان (یا محدودیت طول) بزنه ادامه پیدا می کنه.",
    },
  ],
  en: [
    {
      id: "text",
      title: "Input text",
      description:
        "Everything starts with a text: what the user typed or the part of the conversation we have so far.",
    },
    {
      id: "tokens",
      title: "Tokenizer: text to pieces",
      description:
        "The tokenizer breaks the text into smaller chunks. In the real o200k_base tokenizer, “I love programming” becomes three tokens: I, “ love”, and “ programming”. Notice the space before the word is part of the token too (shown here as ·).",
    },
    {
      id: "ids",
      title: "Each token’s ID",
      description:
        "Every token gets a number (ID). That number is the address of a row in the big embedding table; it has no meaning by itself.",
    },
    {
      id: "embedding",
      title: "Embedding: ID to vector",
      description:
        "The model turns each token’s ID into a vector of numbers. That vector is the token’s initial representation, showing its meaning and properties in number space. Real dimensions are usually a few thousand; here you’re seeing just a few sample numbers.",
    },
    {
      id: "transformer",
      title: "Position + Transformer layers",
      description:
        "Each vector gets position info added so word order is known. Then they all pass through several Attention and MLP layers; each token gathers info from related words and its representation gets richer.",
    },
    {
      id: "logits",
      title: "Logits: raw scores for the next token",
      description:
        "Now, from the last token’s representation, the model builds a raw score for every possible token in the vocabulary, called logits. These scores aren’t probabilities yet and don’t have to add up to 100.",
    },
    {
      id: "softmax",
      title: "Softmax: score to probability",
      description:
        "Softmax turns those raw scores into probabilities: they’re all between 0 and 1 and add up to exactly 1 (or 100%). Now the model can say how likely each token is to be the next one.",
    },
    {
      id: "next",
      title: "Pick the next token",
      description:
        "The model picks a token from this probability distribution; usually by sampling, so it doesn’t always pick the highest probability. Here we’re assuming because gets picked and added to the text.",
    },
    {
      id: "loop",
      title: "The same loop runs again",
      description:
        "Now the whole new text goes back to step 1: tokenize, embedding, Transformer, logits, softmax, and pick the next token. This continues until the model outputs an end token (or hits a length limit).",
    },
  ],
};

function StepVisual({ id, lang }: { id: Step["id"]; lang: Lang }) {
  const isFa = lang === "fa";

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
          {isFa
            ? "فاصلهٔ قبل از کلمه جزو همون توکنه؛ با · نشونش دادیم."
            : "The space before the word is part of the token; shown here as ·."}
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
              <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold text-on-accent">
                {formatNumber(index + 1, lang)}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-3 text-center text-[0.78rem] leading-relaxed text-muted">
          {isFa
            ? "+ اطلاعات موقعیت ← چندین لایه Attention و MLP ← بازنمایی نهایی هر توکن"
            : "+ position info → several Attention and MLP layers → final representation for each token"}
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
            key={item.ltr ? item.token : "rest"}
            pct={item.pct}
            lang={lang}
            label={
              item.ltr ? (
                <span dir="ltr" className="font-medium">
                  {item.token}
                </span>
              ) : (
                <span className="text-muted">
                  {isFa ? "بقیهٔ واژگان" : "rest of the vocabulary"}
                </span>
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
        {isFa
          ? "همین متن جدید دوباره از مرحلهٔ ۱ می ره"
          : "This new text goes through step 1 again"}
      </p>
    </div>
  );
}

export function PipelineTrace({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const steps = STEPS[lang];
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  return (
    <div>
      <p className="text-[0.82rem] font-semibold text-muted">
        {isFa
          ? "یه مثال رو مرحله به مرحله دنبال کن"
          : "Follow one example step by step"}
      </p>

      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-label={isFa ? "مراحل پردازش متن" : "Text processing stages"}
      >
        {steps.map((item, index) => {
          const isActive = index === stepIndex;
          const isDone = index < stepIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStepIndex(index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={
                isFa
                  ? `مرحله ${formatNumber(index + 1, lang)}: ${item.title}`
                  : `Step ${formatNumber(index + 1, lang)}: ${item.title}`
              }
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                isActive
                  ? "border-accent bg-accent text-on-accent"
                  : isDone
                    ? "border-accent/30 bg-accent-soft text-accent"
                    : "border-border bg-surface-2 text-muted hover:border-accent"
              }`}
            >
              {formatNumber(index + 1, lang)}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-border bg-surface-2 px-4 py-4"
      >
        <p className="text-[0.72rem] font-bold text-accent">
          {isFa
            ? `مرحله ${formatNumber(stepIndex + 1, lang)} از ${formatNumber(steps.length, lang)}`
            : `Step ${formatNumber(stepIndex + 1, lang)} of ${formatNumber(steps.length, lang)}`}
        </p>
        <p className="mt-1 text-[0.98rem] font-extrabold text-ink">
          {step.title}
        </p>

        <div className="mt-3">
          <StepVisual id={step.id} lang={lang} />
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
              prev === steps.length - 1 ? 0 : prev + 1,
            )
          }
          className="min-h-11 cursor-pointer rounded-full border border-accent bg-accent px-4 py-2 text-xs font-semibold text-on-accent transition-opacity hover:opacity-90"
        >
          {isLast
            ? isFa
              ? "از اول شروع کن"
              : "Start over"
            : isFa
              ? "قدم بعدی"
              : "Next step"}
        </button>
      </div>

      <SimulationNote className="mt-4" lang={lang}>
        {isFa
          ? "متن و IDهای این مسیر از توکنایزر واقعی o200k_base هستن؛ ولی بردارهای embedding، عددهای logits و احتمال ها نمونه ان و از یه مدل واقعی نیومدن؛ فقط می خوان نشون بدن هر مرحله چه کاری انجام می ده."
          : "The text and IDs in this path come from the real o200k_base tokenizer; but the embedding vectors, logit numbers, and probabilities are samples and don’t come from a real model — they’re just here to show what each stage does."}
      </SimulationNote>
    </div>
  );
}
