import { GLOSSARY } from "@/lib/content";
import type { Lang } from "@/lib/format";

export function Glossary({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";

  return (
    <details className="group mt-14 rounded-2xl border border-border bg-surface">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[0.72rem] font-bold text-accent">
            {isFa ? "واژه‌نامه" : "Glossary"}
          </span>
          <span className="mt-1 block text-lg font-extrabold text-ink">
            {isFa
              ? "اگه یه اصطلاح یادت رفت، اینجا رو باز کن"
              : "Forgot a term? Open this up"}
          </span>
          <span className="mt-1 block text-[0.84rem] leading-loose text-muted">
            {isFa
              ? "۲۳ اصطلاح مهم، با توضیح کوتاه و خودمونی."
              : "23 key terms, with short, plain-English explanations."}
          </span>
        </span>
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>

      <div className="border-t border-border px-5 py-5 sm:px-6">
        {GLOSSARY[lang].map((group) => (
          <section key={group.title} className="mt-6 first:mt-0">
            <h3 className="mb-2 text-[0.8rem] font-bold text-accent">
              {group.title}
            </h3>
            <dl className="grid gap-2 sm:grid-cols-2">
              {group.terms.map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl border border-border bg-surface-2 px-3.5 py-3"
                >
                  <dt className="text-[0.88rem] font-bold text-ink">
                    {item.term}
                  </dt>
                  <dd className="mt-1 text-[0.82rem] leading-loose text-muted">
                    {item.def}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </details>
  );
}
