"use client";

import { useState } from "react";
import {
  CTX_MESSAGES,
  CTX_NAME_TOKEN,
  type CtxMessage,
} from "@/lib/content";
import { formatNumber, type Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

type CtxData = {
  messages: readonly CtxMessage[];
  total: number;
  offsets: number[];
  nameIndex: number;
};

function buildCtxData(lang: Lang): CtxData {
  const messages = CTX_MESSAGES[lang];
  const total = messages.reduce(
    (sum, message) => sum + message.tokens.length,
    0,
  );
  const offsets = messages.map((_, index) =>
    messages
      .slice(0, index)
      .reduce((sum, message) => sum + message.tokens.length, 0),
  );
  const flatTokens = messages.flatMap((message) => [...message.tokens]);
  const nameIndex = flatTokens.indexOf(CTX_NAME_TOKEN[lang]);
  return { messages, total, offsets, nameIndex };
}

const CTX_DATA: Record<Lang, CtxData> = {
  fa: buildCtxData("fa"),
  en: buildCtxData("en"),
};

export function ContextWindowDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const data = CTX_DATA[lang];
  const [rawSize, setSize] = useState(Math.max(8, data.total - 8));
  const size = Math.min(rawSize, data.total);
  const firstVisible = data.total - size;
  const nameVisible =
    data.nameIndex !== -1 && data.nameIndex >= firstVisible;
  const name = CTX_NAME_TOKEN[lang];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.9rem] font-semibold text-ink">
        {isFa
          ? "چی داخل پنجرهٔ context هست؟"
          : "What’s inside the context window?"}
      </p>
      <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
        {isFa ? (
          <>
            پنجره از آخرین توکن به عقب شمرده می شه؛ هر چی قدیمی تر باشه،
            اول تر از پنجره بیرون می ره. کلمهٔ «{name}» با کادر آبی مشخص شده.
          </>
        ) : (
          <>
            The window counts backward from the latest token; the older
            something is, the sooner it falls out. The name “{name}” is marked
            with a blue outline.
          </>
        )}
      </p>

      <div className="mt-4 flex flex-col gap-2.5">
        {data.messages.map((message, messageIndex) => {
          const offset = data.offsets[messageIndex] ?? 0;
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
                    {isFa
                      ? "کاملاً بیرون پنجره"
                      : "Completely outside the window"}
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {message.tokens.map((token, tokenIndex) => {
                  const globalIndex = offset + tokenIndex;
                  const isVisible = globalIndex >= firstVisible;
                  const isName = globalIndex === data.nameIndex;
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
          {isFa ? "اندازهٔ پنجره: " : "Window size: "}
          <span className="text-accent">{formatNumber(size, lang)}</span>{" "}
          {isFa ? "توکن" : "tokens"}
        </label>
        <span className="text-[0.75rem] text-muted">
          {isFa
            ? `${formatNumber(size, lang)} داخل پنجره · ${formatNumber(data.total - size, lang)} بیرون`
            : `${formatNumber(size, lang)} inside · ${formatNumber(data.total - size, lang)} outside`}
        </span>
      </div>
      <input
        id="ctxSlider"
        type="range"
        min={8}
        max={data.total}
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
          isFa ? (
            <>
              کلمهٔ «{name}» هنوز داخل پنجره ست. مدل می تونه به سؤال «اسم من چی
              بود؟» جواب بده، چون اطلاعاتش رو تو همین context می بینه.
            </>
          ) : (
            <>
              The name “{name}” is still inside the window. The model can answer
              “What was my name?” because it sees that info right in the
              context.
            </>
          )
        ) : isFa ? (
          <>
            کلمهٔ «{name}» از پنجره بیرون افتاد. مدل هیچ راهی نداره ازش خبر
            داشته باشه؛ فقط می تونه حدس بزنه یا بگه که نمی دونه. مگر این که
            برنامه دوباره یه جای دیگه (مثلاً تو system prompt یا یه خلاصه) بهش
            داده باشه.
          </>
        ) : (
          <>
            The name “{name}” fell out of the window. The model has no way to
            know it; it can only guess or say it doesn’t know — unless the app
            put it somewhere else (like in the system prompt or a summary).
          </>
        )}
      </p>

      <SimulationNote className="mt-4" lang={lang}>
        {isFa
          ? "برای ساده شدن، هر کلمه یا علامت نگارشی رو یه توکن حساب کردیم؛ تو واقعیت توکن ها می تونن ریزتر باشن و یه کلمهٔ بلند چند توکن بشه."
          : "To keep it simple, we counted every word or punctuation mark as one token; in reality tokens can be smaller, and a long word can become several tokens."}
      </SimulationNote>
    </div>
  );
}
