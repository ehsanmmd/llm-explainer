"use client";

import { useReaderProgress } from "@/hooks/useReaderProgress";
import type { Lang } from "@/lib/format";
import { TocList } from "./TocList";

export function SidebarToc({ lang }: { lang: Lang }) {
  const { active } = useReaderProgress();
  const label = lang === "fa" ? "فهرست بخش‌ها" : "Contents";

  return (
    <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto pe-2 xl:block">
      <p className="mb-3 text-[0.68rem] font-bold tracking-[0.18em] text-muted">
        {label}
      </p>
      <nav aria-label={label}>
        <TocList active={active} variant="sidebar" lang={lang} />
      </nav>
    </aside>
  );
}
