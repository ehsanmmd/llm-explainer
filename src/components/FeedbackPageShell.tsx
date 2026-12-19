import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { FeedbackSummary } from "@/components/FeedbackSummary";
import { readFeedbackData, type FeedbackData } from "@/lib/feedbackStore";
import type { Lang } from "@/lib/format";

export const metadata: Metadata = {
  title: "بازخورد بخش ها | توکن چیه؟",
  robots: { index: false, follow: false },
};

async function FeedbackContent({ lang }: { lang: Lang }) {
  await connection();

  let data: FeedbackData | null = null;
  try {
    data = await readFeedbackData();
  } catch (error) {
    console.error("Failed to load feedback", error);
  }

  if (!data) {
    return (
      <p className="rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-loose text-muted">
        {lang === "fa"
          ? "خواندن داده ها خطا داد. اتصال Upstash یا فایل لوکال .data/feedback.json را بررسی کن."
          : "Couldn’t load feedback. Check the Upstash connection or the local .data/feedback.json file."}
      </p>
    );
  }

  return <FeedbackSummary lang={lang} data={data} />;
}

export function FeedbackPageShell({ lang }: { lang: Lang }) {
  const isFa = lang === "fa";
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-accent">
          {isFa ? "خلاصهٔ بازخورد" : "Feedback summary"}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {isFa ? "بازخورد بخش ها" : "Section feedback"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-loose text-muted">
          {isFa
            ? "تعداد رأی های «مفید بود» و «مفید نبود» هر بخش. این صفحه در موتورهای جستجو ایندکس نمی شه."
            : "Counts of “Helpful” and “Not helpful” votes per section. This page isn’t indexed by search engines."}
        </p>
      </div>
      <Suspense
        fallback={
          <p className="text-sm text-muted">
            {isFa ? "داره بارگذاری می شه..." : "Loading…"}
          </p>
        }
      >
        <FeedbackContent lang={lang} />
      </Suspense>
    </main>
  );
}
