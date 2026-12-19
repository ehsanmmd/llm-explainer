"use client";

import {
  PARTS,
  SECTION_LABELS,
  SECTIONS,
  type Lang,
  type SectionId,
} from "@/lib/content";

export function TocList({
  active,
  variant,
  onNavigate,
  lang,
}: {
  active: SectionId;
  variant: "sidebar" | "drawer";
  onNavigate?: () => void;
  lang: Lang;
}) {
  const isSidebar = variant === "sidebar";
  const sections = SECTIONS[lang];
  const labels = SECTION_LABELS[lang];
  const intro = sections[0];
  const summary = sections[sections.length - 1];

  const linkClass = (isActive: boolean) =>
    isSidebar
      ? `block rounded-e-lg border-s-2 px-3 py-1.5 text-[0.78rem] leading-6 transition-colors ${
          isActive
            ? "border-s-accent bg-accent-soft/60 font-bold text-accent"
            : "border-s-transparent text-muted hover:border-s-border-strong hover:text-ink"
        }`
      : `block rounded-lg border-s-2 px-3 py-2 text-[0.82rem] leading-6 transition-colors ${
          isActive
            ? "border-s-accent bg-accent-soft/60 font-bold text-accent"
            : "border-s-transparent text-muted hover:bg-surface-2 hover:text-ink"
        }`;

  const renderLink = (id: SectionId) => {
    const isActive = id === active;
    return (
      <a
        href={`#${id}`}
        onClick={onNavigate}
        aria-current={isActive ? "location" : undefined}
        className={linkClass(isActive)}
      >
        {labels[id]}
      </a>
    );
  };

  const item = (id: SectionId) => <li key={id}>{renderLink(id)}</li>;

  return (
    <ul className="flex flex-col gap-0.5">
      {item(intro.id)}
      {PARTS[lang].map((part) => (
        <li key={part.id} className="mt-3">
          <p
            className={`px-3 pb-1 font-bold text-muted ${
              isSidebar ? "text-[0.68rem]" : "text-[0.74rem]"
            }`}
          >
            {part.shortTitle}
          </p>
          <ul className="flex flex-col gap-0.5">
            {part.sectionIds.map((id) => item(id))}
          </ul>
        </li>
      ))}
      <li className="mt-3 border-t border-border pt-2">
        {renderLink(summary.id)}
      </li>
    </ul>
  );
}
