"use client";

import { useReaderProgress } from "@/hooks/useReaderProgress";
import { TocList } from "./TocList";

export function SidebarToc() {
  const { active } = useReaderProgress();

  return (
    <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto pe-2 xl:block">
      <p className="mb-3 text-[0.68rem] font-bold tracking-[0.18em] text-muted">
        فهرست بخش‌ها
      </p>
      <nav aria-label="فهرست بخش‌ها">
        <TocList active={active} variant="sidebar" />
      </nav>
    </aside>
  );
}
