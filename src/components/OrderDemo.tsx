"use client";

import { useState } from "react";
import { ORDER_A, ORDER_B } from "@/lib/content";
import { toFa } from "@/lib/format";

type OrderWord = (typeof ORDER_A)[number];

function WordChip({
  word,
  position,
  withPos,
  highlighted,
  onSelect,
}: {
  word: OrderWord;
  position: number;
  withPos: boolean;
  highlighted: boolean;
  onSelect: () => void;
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
        <span className="rounded-full bg-accent px-2 py-0.5 text-[0.68rem] font-bold text-white">
          {toFa(position)}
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
}: {
  label: string;
  words: readonly OrderWord[];
  withPos: boolean;
  highlight: OrderWord | null;
  onSelect: (word: OrderWord) => void;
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
}: {
  label: string;
  words: readonly OrderWord[];
  highlight: OrderWord | null;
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
            <span className="rounded bg-accent px-1.5 text-[0.62rem] font-bold text-white">
              +{toFa(index + 1)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function OrderDemo() {
  const [withPos, setWithPos] = useState(false);
  const [highlight, setHighlight] = useState<OrderWord | null>("dog");

  const posA = highlight ? ORDER_A.indexOf(highlight) + 1 : null;
  const posB = highlight ? ORDER_B.indexOf(highlight) + 1 : null;

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.82rem] font-semibold text-muted">
          روی هر کلمه کلیک کن تا جایگاهش رو تو دو جمله ببینی
        </p>
        <button
          type="button"
          onClick={() => setWithPos((prev) => !prev)}
          aria-pressed={withPos}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            withPos
              ? "border-accent bg-accent text-white hover:opacity-90"
              : "border-border bg-surface-2 text-ink hover:border-accent"
          }`}
        >
          {withPos
            ? "حذف اطلاعات موقعیت"
            : "اضافه کردن اطلاعات موقعیت"}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <SentenceRow
          label="جملهٔ A: «سگ، مرد رو گاز گرفت»"
          words={ORDER_A}
          withPos={withPos}
          highlight={highlight}
          onSelect={setHighlight}
        />
        <SentenceRow
          label="جملهٔ B: «مرد، سگ رو گاز گرفت»"
          words={ORDER_B}
          withPos={withPos}
          highlight={highlight}
          onSelect={setHighlight}
        />
      </div>

      <div className="mt-4 rounded-xl border border-dashed border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.86rem] font-semibold text-ink">
            مدل چی می‌بینه؟
          </p>
          <span
            className={`rounded-full px-2.5 py-1 text-[0.68rem] font-bold ${
              withPos
                ? "bg-accent-soft text-accent"
                : "bg-surface-2 text-muted"
            }`}
          >
            {withPos
              ? "با موقعیت: دو ورودی متفاوت"
              : "بدون موقعیت: یک ورودی یکسان"}
          </span>
        </div>

        {withPos ? (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <ModelInput label="ورودی جملهٔ A" words={ORDER_A} highlight={highlight} />
            <ModelInput label="ورودی جملهٔ B" words={ORDER_B} highlight={highlight} />
          </div>
        ) : (
          <div className="mt-3 rounded-lg border border-border bg-surface-2 px-3.5 py-3 text-center">
            <p className="text-[0.8rem] text-muted">
              ورودی مدل برای هر دو جمله:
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
              هر دو جمله دقیقاً همین مجموعه‌ان؛ فقط ترتیبشون فرق داره که مدل
              بدون موقعیت نمی‌بینتش.
            </p>
          </div>
        )}

        <p
          aria-live="polite"
          className="mt-3 rounded-lg bg-surface-2 px-3.5 py-2.5 text-center text-[0.88rem] leading-loose text-ink"
        >
          {withPos ? (
            highlight && posA && posB ? (
              <>
                کلمهٔ <b dir="ltr">{highlight}</b> تو جملهٔ A جایگاه{" "}
                {toFa(posA)} و تو جملهٔ B جایگاه {toFa(posB)} داره. برای همین
                ورودی مدل برای دو جمله فرق می‌کنه و می‌تونه فاعل و مفعول رو
                جدا کنه.
              </>
            ) : (
              <>
                حالا هر توکن علاوه بر معنی، یه نشونهٔ موقعیت هم داره. ورودی دو
                جمله با هم فرق داره و مدل می‌تونه فاعل و مفعول رو جدا کنه.
              </>
            )
          ) : highlight ? (
            <>
              کلمهٔ <b dir="ltr">{highlight}</b> تو هر دو جمله هست، ولی بدون
              موقعیت مدل نمی‌تونه بفهمه تو کدوم جمله اول اومده.
            </>
          ) : (
            <>
              بدون موقعیت، مدل فقط می‌فهمه این سه کلمه تو جمله هستن؛ نمی‌فهمه
              کی فاعله و کی مفعول.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
