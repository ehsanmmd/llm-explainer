"use client";

import { useState } from "react";
import type { Lang } from "@/lib/format";
import { SimulationNote } from "./ui";

const BLOCK_PARTS: Record<
  Lang,
  readonly {
    id: string;
    label: string;
    title: string;
    description: string;
  }[]
> = {
  fa: [
    {
      id: "norm1",
      label: "Normalization",
      title: "۱. نرمال سازی ورودی",
      description:
        "قبل از Attention، عددهای ورودی متعادل می شن تا خیلی بزرگ یا خیلی کوچیک نباشن. این کار باعث می شه training پایدارتر باشه و شبکه های خیلی عمیق راحت تر یاد بگیرن. نرمال سازی معنی رو عوض نمی کنه؛ فقط مقیاس عددها رو تنظیم می کنه.",
    },
    {
      id: "attention",
      label: "Multi-Head Attention",
      title: "۲. توجه چندسره",
      description:
        "اینجا چند Attention به طور موازی کار می کنن. هر head می تونه یه نوع رابطهٔ متفاوت رو بگیره: یکی به فاعل و مفعول نگاه می کنه، یکی به کلمه های هم معنی، یکی به فاصلهٔ کلمه ها. آخرش نتیجهٔ همهٔ headها با هم ترکیب می شه.",
    },
    {
      id: "res1",
      label: "+ Residual",
      title: "۳. جمع کردن با ورودی",
      description:
        "خروجی Attention با ورودی همون لایه جمع می شه. به این مسیر می گن Residual Connection یا میان بر. فایده ش اینه که اطلاعات قبلی گم نشن و gradient راحت تر به لایه های پایین برگرده؛ بدون این میان بر، train کردن شبکه های خیلی عمیق سخت می شه.",
    },
    {
      id: "norm2",
      label: "Normalization",
      title: "۴. نرمال سازی دوباره",
      description:
        "بعد از Attention و جمع شدن با ورودی، دوباره عددها متعادل می شن. این چرخهٔ «نرمال سازی → محاسبه → جمع با ورودی» تو هر نیمهٔ بلوک تکرار می شه.",
    },
    {
      id: "mlp",
      label: "MLP",
      title: "۵. پردازش هر توکن",
      description:
        "MLP روی بازنمایی هر توکن جداگانه کار می کنه: اول ابعاد رو بزرگ تر می کنه، بعد با یه تابع غیرخطی ویژگی های مهم رو فعال می کنه و آخرش دوباره جمع وجورش می کنه. اینجاست که خیلی از الگوها و دانش مدل شکل می گیره.",
    },
    {
      id: "res2",
      label: "+ Residual",
      title: "۶. جمع کردن با ورودی دوباره",
      description:
        "خروجی MLP هم با ورودی خودش جمع می شه. نتیجه می ره به بلوک بعدی. همین بلوک، ده ها بار پشت سر هم تکرار می شه و هر بار بازنمایی ها یه کم دقیق تر می شن.",
    },
  ],
  en: [
    {
      id: "norm1",
      label: "Normalization",
      title: "1. Normalize the input",
      description:
        "Before Attention, the input numbers get balanced so they’re not too huge or too tiny. This makes training more stable and helps very deep networks learn more easily. Normalization doesn’t change the meaning; it just adjusts the scale of the numbers.",
    },
    {
      id: "attention",
      label: "Multi-Head Attention",
      title: "2. Multi-head attention",
      description:
        "Here several Attentions run in parallel. Each head can pick up a different kind of relationship: one looks at subject and object, one at similar-meaning words, one at distances between words. At the end, all the heads’ results get combined.",
    },
    {
      id: "res1",
      label: "+ Residual",
      title: "3. Add it back to the input",
      description:
        "The Attention output gets added to the input of that same layer. This path is called a Residual Connection or shortcut. The benefit is that previous information doesn’t get lost and gradients can flow back to lower layers more easily; without this shortcut, training very deep networks is hard.",
    },
    {
      id: "norm2",
      label: "Normalization",
      title: "4. Normalize again",
      description:
        "After Attention and adding it back to the input, the numbers get balanced again. This cycle of “normalize → compute → add to input” repeats in each half of the block.",
    },
    {
      id: "mlp",
      label: "MLP",
      title: "5. Process each token",
      description:
        "The MLP works on each token’s representation separately: first it expands the dimensions, then uses a nonlinear function to activate important features, and finally squashes it back down. This is where a lot of the model’s patterns and knowledge take shape.",
    },
    {
      id: "res2",
      label: "+ Residual",
      title: "6. Add it back to the input again",
      description:
        "The MLP output also gets added to its own input. The result goes to the next block. This same block repeats dozens of times, and each time the representations get a little sharper.",
    },
  ],
};

export function TransformerBlockDemo({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  const parts = BLOCK_PARTS[lang];
  const [activeId, setActiveId] = useState<string>("attention");
  const active = parts.find((part) => part.id === activeId) ?? parts[0];

  return (
    <div className="card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-[0.82rem] font-semibold text-muted">
        {isFa
          ? "روی هر تیکه کلیک کن تا نقشش رو ببینی"
          : "Click any piece to see what it does"}
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-start">
        <div dir="ltr" className="flex flex-col items-stretch gap-1.5">
          <div className="rounded-lg border border-dashed border-border bg-surface-2 px-3 py-2 text-center text-[0.8rem] text-muted">
            {isFa ? "ورودی از بلوک قبلی" : "Input from the previous block"}
          </div>
          <span aria-hidden className="text-center text-sm text-muted">
            ↓
          </span>

          {parts.map((part, index) => {
            const isActive = part.id === activeId;
            return (
              <div key={`${part.id}-${index}`} className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveId(part.id)}
                  aria-pressed={isActive}
                  className={`min-h-10 cursor-pointer rounded-lg border px-3 py-2 text-center text-[0.8rem] font-medium transition-colors ${
                    isActive
                      ? "border-accent bg-accent text-on-accent"
                      : "border-border bg-surface-2 text-ink hover:border-accent"
                  }`}
                >
                  {part.label}
                </button>
                {index < parts.length - 1 && (
                  <span aria-hidden className="text-center text-sm text-muted">
                    ↓
                  </span>
                )}
              </div>
            );
          })}

          <span aria-hidden className="text-center text-sm text-muted">
            ↓
          </span>
          <div className="rounded-lg border border-dashed border-border bg-surface-2 px-3 py-2 text-center text-[0.8rem] text-muted">
            {isFa ? "خروجی به بلوک بعدی" : "Output to the next block"}
          </div>
        </div>

        <div
          aria-live="polite"
          className="rounded-xl border border-border bg-surface-2 px-4 py-4"
        >
          <p className="text-[0.9rem] font-semibold text-ink">{active.title}</p>
          <p className="mt-1.5 text-[0.88rem] leading-loose text-muted">
            {active.description}
          </p>
        </div>
      </div>

      <SimulationNote className="mt-4" lang={lang}>
        {isFa
          ? "این دیاگرام یه بلوک ساده شده ست. بعضی مدل ها ترتیب نرمال سازی رو فرق می ذارن یا از روش های جدیدتر مثل RMSNorm استفاده می کنن."
          : "This diagram is a simplified block. Some models put normalization in a different order or use newer methods like RMSNorm."}
      </SimulationNote>
    </div>
  );
}
