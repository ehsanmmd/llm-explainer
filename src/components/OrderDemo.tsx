"use client";

import { useState } from "react";
import { ORDER_A, ORDER_B } from "@/lib/content";
import { formatNumber, type Lang } from "@/lib/format";

type OrderWord = (typeof ORDER_A)[number];

function WordChip({
  word,
  position,
  withPos,
  highlighted,
  onSelect,
  lang,
}: {
  word: OrderWord;
  position: number;
  withPos: boolean;
  highlighted: boolean;
  onSelect: () => void;
  lang: Lang;
}) {
  return (
    <button
      type="button"
      dir="ltr"
      onClick={onSelect}
      aria-pressed={highlighted}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-1.5 text-base font-bold transition-all ${
        highlighted
          ? "bg-accent-soft text-ink ring-2 ring-accent"
          : "bg-tok3 text-ink hover:ring-2 hover:ring-accent/40"
      }`}
    >
      {word}
      {withPos && (
        <span className="rounded-full bg-accent px-2 py-0.5 text-[0.68rem] font-bold text-on-accent">
          {formatNumber(position, lang)}
        </span>
      )}
    </button>
  );
}

function SentenceRow({
  label,
  words,
  withPos,
  highlight,
  onSelect,
  lang,
}: {
  label: string;
  words: readonly OrderWord[];
  withPos: boolean;
  highlight: OrderWord | null;
  onSelect: (word: OrderWord) => void;
  lang: Lang;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface-2 px-4 py-3">
      <p className="mb-2 text-[0.82rem] font-semibold text-muted">{label}</p>
      <div dir="ltr" className="flex flex-wrap justify-center gap-2.5">
        {words.map((word, index) => (
          <WordChip
            key={`${word}-${index}`}
            word={word}
            position={index + 1}
            withPos={withPos}
            highlighted={highlight === word}
            onSelect={() => onSelect(word)}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
}

function ModelInput({
  label,
  words,
  highlight,
  lang,
}: {
  label: string;
  words: readonly OrderWord[];
  highlight: OrderWord | null;
  lang: Lang;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2.5">
      <p className="text-[0.72rem] font-bold text-muted">{label}</p>
      <div dir="ltr" className="mt-2 flex flex-wrap gap-1.5">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[0.8rem] text-ink ${
              highlight === word
                ? "bg-accent-soft ring-1 ring-accent"
                : "bg-surface"
            }`}
          >
            {word}
            <span className="rounded bg-accent px-1.5 text-[0.62rem] font-bold text-on-accent">
              +{formatNumber(index + 1, lang)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function OrderDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const [withPos, setWithPos] = useState(false);
  const [highlight, setHighlight] = useState<OrderWord | null>("dog");

  const posA = highlight ? ORDER_A.indexOf(highlight) + 1 : null;
  const posB = highlight ? ORDER_B.indexOf(highlight) + 1 : null;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.82rem] font-semibold text-muted">
          {isFa
            ? "روی هر کلمه کلیک کن تا جایگاهش رو تو دو جمله ببینی"
            : "Click any word to see its position in the two sentences"}
        </p>
        <button
          type="button"
          onClick={() => setWithPos((prev) => !prev)}
          aria-pressed={withPos}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            withPos
              ? "border-accent bg-accent text-on-accent hover:opacity-90"
              : "border-border bg-surface-2 text-ink hover:border-accent"
          }`}
        >
          {isFa
            ? withPos
              ? "حذف اطلاعات موقعیت"
              : "اضافه کردن اطلاعات موقعیت"
            : withPos
              ? "Remove position info"
              : "Add position info"}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <SentenceRow
          label={
            isFa ? "جملهٔ A: «سگ، مرد رو گاز گرفت»" : "Sentence A: “dog bites man”"
          }
          words={ORDER_A}
          withPos={withPos}
          highlight={highlight}
          onSelect={setHighlight}
          lang={lang}
        />
        <SentenceRow
          label={
            isFa ? "جملهٔ B: «مرد، سگ رو گاز گرفت»" : "Sentence B: “man bites dog”"
          }
          words={ORDER_B}
          withPos={withPos}
          highlight={highlight}
          onSelect={setHighlight}
          lang={lang}
        />
      </div>

      <div className="mt-4 rounded-xl border border-dashed border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.86rem] font-semibold text-ink">
            {isFa ? "مدل چی می بینه؟" : "What does the model see?"}
          </p>
          <span
            className={`rounded-full px-2.5 py-1 text-[0.68rem] font-bold ${
              withPos
                ? "bg-accent-soft text-accent"
                : "bg-surface-2 text-muted"
            }`}
          >
            {isFa
              ? withPos
                ? "با موقعیت: دو ورودی متفاوت"
                : "بدون موقعیت: یک ورودی یکسان"
              : withPos
                ? "With position: two different inputs"
                : "Without position: one identical input"}
          </span>
        </div>

        {withPos ? (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <ModelInput
              label={isFa ? "ورودی جملهٔ A" : "Input for Sentence A"}
              words={ORDER_A}
              highlight={highlight}
              lang={lang}
            />
            <ModelInput
              label={isFa ? "ورودی جملهٔ B" : "Input for Sentence B"}
              words={ORDER_B}
              highlight={highlight}
              lang={lang}
            />
          </div>
        ) : (
          <div className="mt-3 rounded-lg border border-border bg-surface-2 px-3.5 py-3 text-center">
            <p className="text-[0.8rem] text-muted">
              {isFa
                ? "ورودی مدل برای هر دو جمله:"
                : "Model input for both sentences:"}
            </p>
            <p
              dir="ltr"
              className="mt-1 font-mono text-[0.95rem] font-bold text-ink"
            >
              {"{ "}
              {ORDER_A.join(", ")}
              {" }"}
            </p>
            <p className="mt-1.5 text-[0.8rem] leading-loose text-muted">
              {isFa
                ? "هر دو جمله دقیقاً همین مجموعه ان؛ فقط ترتیبشون فرق داره که مدل بدون موقعیت نمی بینتش."
                : "Both sentences are exactly this set; only the order differs, which the model can’t see without position."}
            </p>
          </div>
        )}

        <p
          aria-live="polite"
          className="mt-3 rounded-lg bg-surface-2 px-3.5 py-2.5 text-center text-[0.88rem] leading-loose text-ink"
        >
          {withPos ? (
            highlight && posA && posB ? (
              isFa ? (
                <>
                  کلمهٔ <b dir="ltr">{highlight}</b> تو جملهٔ A جایگاه{" "}
                  {formatNumber(posA, lang)} و تو جملهٔ B جایگاه{" "}
                  {formatNumber(posB, lang)} داره. برای همین ورودی مدل برای دو
                  جمله فرق می کنه و می تونه فاعل و مفعول رو جدا کنه.
                </>
              ) : (
                <>
                  The word <b dir="ltr">{highlight}</b> is in position{" "}
                  {formatNumber(posA, lang)} in Sentence A and position{" "}
                  {formatNumber(posB, lang)} in Sentence B. So the model’s input
                  differs between the two sentences, and it can tell the subject
                  from the object.
                </>
              )
            ) : isFa ? (
              <>
                حالا هر توکن علاوه بر معنی، یه نشونهٔ موقعیت هم داره. ورودی دو
                جمله با هم فرق داره و مدل می تونه فاعل و مفعول رو جدا کنه.
              </>
            ) : (
              <>
                Now every token has a position tag in addition to its meaning.
                The two sentences get different inputs, and the model can tell
                the subject from the object.
              </>
            )
          ) : highlight ? (
            isFa ? (
              <>
                کلمهٔ <b dir="ltr">{highlight}</b> تو هر دو جمله هست، ولی بدون
                موقعیت مدل نمی تونه بفهمه تو کدوم جمله اول اومده.
              </>
            ) : (
              <>
                The word <b dir="ltr">{highlight}</b> is in both sentences, but
                without position the model can’t tell which sentence it came
                first in.
              </>
            )
          ) : isFa ? (
            <>
              بدون موقعیت، مدل فقط می فهمه این سه کلمه تو جمله هستن؛ نمی فهمه
              کی فاعله و کی مفعول.
            </>
          ) : (
            <>
              Without position, the model only knows these three words are in
              the sentence; it can’t tell who’s the subject and who’s the
              object.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
