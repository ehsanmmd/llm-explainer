import type { ReactNode } from "react";
import type { Part } from "@/lib/content";
import { formatPct, type Lang } from "@/lib/format";

export function PartDivider({ part, lang }: { part: Part; lang: Lang }) {
  return (
    <div
      id={part.id}
      className="mt-16 scroll-mt-24 rounded-2xl border border-accent/20 bg-accent-soft/50 px-5 py-5 sm:px-6 sm:py-6"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-accent px-3 py-1 text-[0.72rem] font-bold text-on-accent">
          {lang === "fa" ? `بخش ${part.number} از ۳` : `Part ${part.number} of 3`}
        </span>
        <span className="text-[0.74rem] font-medium text-muted">
          {part.time}
        </span>
      </div>
      <h2 className="mt-3 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
        {part.title}
      </h2>
      <p className="mt-2 text-[0.92rem] leading-loose text-muted">
        {part.description}
      </p>
    </div>
  );
}

export function Recap({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Lang;
}) {
  return (
    <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3">
      <span
        aria-hidden
        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent"
      >
        ✓
      </span>
      <div>
        <p className="text-[0.72rem] font-bold text-accent">
          {lang === "fa" ? "در یک جمله" : "In one sentence"}
        </p>
        <p className="mt-0.5 text-[0.92rem] leading-loose text-ink">
          {children}
        </p>
      </div>
    </div>
  );
}

export function SimulationNote({
  children,
  className = "",
  lang,
}: {
  children: ReactNode;
  className?: string;
  lang: Lang;
}) {
  return (
    <p
      className={`rounded-lg bg-surface-2 px-3 py-2 text-[0.78rem] leading-loose text-muted ${className}`}
    >
      <span className="me-1.5 rounded-full bg-surface px-2 py-0.5 text-[0.68rem] font-bold text-muted">
        {lang === "fa" ? "نمونهٔ ساده شده" : "Simplified example"}
      </span>{" "}
      {children}
    </p>
  );
}

export function BarRow({
  label,
  pct,
  className = "",
  lang,
}: {
  label: ReactNode;
  pct: number;
  className?: string;
  lang: Lang;
}) {
  return (
    <div
      className={`relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[0.92rem] ${className}`}
    >
      <span
        aria-hidden
        className="candidate-fill absolute inset-y-0 start-0 bg-tok3"
        style={{ width: `${pct}%` }}
      />
      <span className="relative z-10 flex flex-wrap items-center gap-2 text-ink">
        {label}
      </span>
      <span className="relative z-10 shrink-0 text-xs text-muted">
        {formatPct(pct, lang)}
      </span>
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`card-shadow rounded-2xl border border-border bg-surface p-5 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function Aside({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={`relative my-6 rounded-xl bg-tok3 px-4 py-4 pe-4 ps-14 text-[0.9rem] leading-loose text-ink ${className}`}
    >
      <span
        aria-hidden
        className="absolute start-4 top-4 flex size-7 items-center justify-center rounded-full bg-accent font-serif text-base font-bold italic text-on-accent"
      >
        i
      </span>
      {children}
    </aside>
  );
}

export function Note({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`rounded-xl border border-dashed border-border bg-surface-2 px-4 py-3 text-[0.88rem] leading-loose text-muted ${className}`}
    >
      {children}
    </p>
  );
}

export function BridgeQuestion({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`my-8 rounded-xl border border-accent/20 border-s-4 border-s-accent bg-accent-soft/70 px-4 py-4 text-[0.95rem] leading-loose font-semibold text-ink ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  id,
  children,
  eyebrow,
}: {
  id: string;
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 pt-6">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.7rem]">
        {children}
      </h2>
      <div className="mt-3 h-1 w-14 rounded-full bg-accent" />
    </div>
  );
}

export function Lead({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`mt-4 text-[0.98rem] leading-loose text-muted ${className}`}>
      {children}
    </p>
  );
}

export function FlowStep({
  children,
  accent = false,
  className = "",
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border bg-surface px-4 py-2 text-center text-sm leading-7 ${
        accent ? "border-accent font-bold text-accent" : "border-border text-ink"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function FlowArrow({
  direction = "down",
  className = "",
}: {
  direction?: "down" | "left" | "right";
  className?: string;
}) {
  const glyph =
    direction === "down" ? "↓" : direction === "left" ? "←" : "→";
  return (
    <span
      aria-hidden
      className={`text-lg leading-none text-muted ${className}`}
    >
      {glyph}
    </span>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code
      dir="ltr"
      className="inline-block rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-ink"
    >
      {children}
    </code>
  );
}
