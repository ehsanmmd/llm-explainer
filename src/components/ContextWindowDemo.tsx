"use client";

import { useState } from "react";
import { CTX_MESSAGES, CTX_NAME_TOKEN } from "@/lib/content";
import { SimulationNote } from "./ui";

const CTX_TOTAL = CTX_MESSAGES.reduce(
  (sum, message) => sum + message.tokens.length,
  0,
);

const CTX_OFFSETS = CTX_MESSAGES.map((_, index) =>
  CTX_MESSAGES.slice(0, index).reduce(
    (sum, message) => sum + message.tokens.length,
    0,
  ),
);

const CTX_FLAT_TOKENS = CTX_MESSAGES.flatMap((message) => [...message.tokens]);
const CTX_NAME_INDEX = CTX_FLAT_TOKENS.indexOf(CTX_NAME_TOKEN);

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

function toFa(value: number) {
  return String(value).replace(
    /\d/g,
    (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit,
  );
}

export function ContextWindowDemo() {
  const [size, setSize] = useState(Math.max(8, CTX_TOTAL - 8));
  const firstVisible = CTX_TOTAL - size;
  const nameVisible =
    CTX_NAME_INDEX !== -1 && CTX_NAME_INDEX >= firstVisible;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        چی داخل پنجرهٔ context هست؟
      </p>
      <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
        پنجره از آخرین توکن به عقب شمرده می‌شه؛ هر چی قدیمی‌تر باشه، اول‌تر از
        پنجره بیرون می‌ره. کلمهٔ «سارا» با کادر نارنجی مشخص شده.
      </p>

      <div className="mt-4 flex flex-col gap-2.5">
        {CTX_MESSAGES.map((message, messageIndex) => {
          const offset = CTX_OFFSETS[messageIndex] ?? 0;
          const isSystem = message.role === "system";
          const isMessageVisible = message.tokens.some(
            (_, tokenIndex) => offset + tokenIndex >= firstVisible,
          );
          return (
            <div
              key={message.label}
              className={`rounded-xl border border-border px-3 py-2.5 ${
                isSystem ? "bg-surface-2" : "bg-surface"
              } ${isMessageVisible ? "" : "border-dashed opacity-60"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[0.72rem] font-bold text-muted">
                  {message.label}
                </p>
                {!isMessageVisible && (
                  <span className="text-[0.66rem] text-muted">
                    کاملاً بیرون پنجره
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {message.tokens.map((token, tokenIndex) => {
                  const globalIndex = offset + tokenIndex;
                  const isVisible = globalIndex >= firstVisible;
                  const isName = globalIndex === CTX_NAME_INDEX;
                  return (
                    <span
                      key={`${message.label}-${tokenIndex}`}
                      className={`token-chip ${
                        isVisible
                          ? isSystem
                            ? "bg-tok3 text-ink"
                            : "bg-tok2 text-ink"
                          : "border-dashed bg-transparent text-muted line-through decoration-border-strong"
                      } ${isName ? "font-bold outline-2 outline-accent" : ""}`}
                    >
                      {token}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="ctxSlider"
          className="text-[0.88rem] font-semibold text-ink"
        >
          اندازهٔ پنجره:{" "}
          <span className="text-accent">{toFa(size)}</span> توکن
        </label>
        <span className="text-[0.75rem] text-muted">
          {toFa(size)} داخل پنجره · {toFa(CTX_TOTAL - size)} بیرون
        </span>
      </div>
      <input
        id="ctxSlider"
        type="range"
        min={8}
        max={CTX_TOTAL}
        value={size}
        onChange={(event) => setSize(Number(event.target.value))}
        className="mt-2 w-full cursor-pointer"
        style={{ accentColor: "var(--accent)" }}
      />

      <p
        aria-live="polite"
        className="mt-3 rounded-xl bg-surface-2 px-3 py-2.5 text-center text-[0.9rem] leading-loose text-ink"
      >
        {nameVisible ? (
          <>
            کلمهٔ «سارا» هنوز داخل پنجره‌ست. مدل می‌تونه به سؤال «اسم من چی
            بود؟» جواب بده، چون اطلاعاتش رو تو همین context می‌بینه.
          </>
        ) : (
          <>
            کلمهٔ «سارا» از پنجره بیرون افتاد. مدل هیچ راهی نداره ازش خبر
            داشته باشه؛ فقط می‌تونه حدس بزنه یا بگه که نمی‌دونه. مگر این که
            برنامه دوباره یه جای دیگه (مثلاً تو system prompt یا یه خلاصه) بهش
            داده باشه.
          </>
        )}
      </p>

      <SimulationNote className="mt-4">
        برای ساده‌شدن، هر کلمه یا علامت نگارشی رو یه توکن حساب کردیم؛ تو
        واقعیت توکن‌ها می‌تونن ریزتر باشن و یه کلمهٔ بلند چند توکن بشه.
      </SimulationNote>
    </div>
  );
}
