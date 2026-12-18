"use client";

import { useState } from "react";
import { ORDER_A, ORDER_B } from "@/lib/content";

function OrderChips({
  words,
  withPos,
}: {
  words: readonly string[];
  withPos: boolean;
}) {
  return (
    <div dir="ltr" className="flex flex-wrap justify-center gap-2.5">
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-flex items-center gap-2 rounded-xl bg-tok3 px-4 py-1.5 text-base font-bold text-ink transition-transform"
        >
          {word}
          {withPos && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-[0.68rem] font-bold text-white">
              {index + 1}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export function OrderDemo() {
  const [withPos, setWithPos] = useState(false);

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="mb-2 text-[0.82rem] font-semibold text-muted">
        جملهٔ A: «سگ، مرد رو گاز گرفت»
      </p>
      <OrderChips words={ORDER_A} withPos={withPos} />

      <p className="mt-4 mb-2 text-[0.82rem] font-semibold text-muted">
        جملهٔ B: «مرد، سگ رو گاز گرفت»
      </p>
      <OrderChips words={ORDER_B} withPos={withPos} />

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={() => setWithPos((prev) => !prev)}
          className="cursor-pointer rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
        >
          {withPos
            ? "برگرد به حالت بدون موقعیت"
            : "اطلاعات موقعیت رو اضافه کن"}
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-4 text-center text-[0.95rem] leading-loose text-ink"
      >
        {withPos ? (
          <>
            حالا هر توکن یه برچسب موقعیت داره. تو جملهٔ A کلمهٔ{" "}
            <b dir="ltr">dog</b> تو جایگاه ۱ و <b dir="ltr">man</b> تو جایگاه
            ۳ه، ولی تو جملهٔ B برعکسه. ورودی دو جمله فرق می‌کنه و مدل می‌تونه
            معنی شون رو جدا کنه.
          </>
        ) : (
          <>
            ورودی مدل برای هر دو جمله دقیقاً یکیه: مجموعهٔ{" "}
            <b dir="ltr">{"{dog, bites, man}"}</b>. مدل نمی‌تونه بفهمه کی کیو
            گاز گرفته.
          </>
        )}
      </p>
    </div>
  );
}
