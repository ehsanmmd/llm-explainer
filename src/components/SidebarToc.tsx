"use client";

import { SECTIONS } from "@/lib/content";
import { useReaderProgress } from "@/hooks/useReaderProgress";

export function SidebarToc() {
  const { active } = useReaderProgress();

  return (
    <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto pe-2 xl:block">
      <p className="mb-3 text-[0.68rem] font-bold tracking-[0.18em] text-muted">
        فهرست بخش‌ها
      </p>
      <nav aria-label="فهرست بخش‌ها">
        <ul className="flex flex-col gap-0.5">
          {SECTIONS.map((section) => {
            const isActive = section.id === active;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`block rounded-e-lg border-s-2 px-3 py-1.5 text-[0.78rem] leading-6 transition-colors ${
                    isActive
                      ? "border-s-accent bg-accent-soft/60 font-bold text-accent"
                      : "border-s-transparent text-muted hover:border-s-border-strong hover:text-ink"
                  }`}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
