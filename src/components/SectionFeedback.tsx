"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import type { FeedbackSectionId, FeedbackVote } from "@/lib/feedback";
import type { Lang } from "@/lib/format";

function ThumbIcon({ down = false }: { down?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5"
      aria-hidden="true"
    >
      {down ? (
        <>
          <path d="M17 14V3" />
          <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
        </>
      ) : (
        <>
          <path d="M7 10v11" />
          <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
        </>
      )}
    </svg>
  );
}

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readStoredVote(storageKey: string): FeedbackVote | null {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored === "up" || stored === "down" ? stored : null;
  } catch {
    return null;
  }
}

export function SectionFeedback({
  sectionId,
  lang,
}: {
  sectionId: FeedbackSectionId;
  lang: Lang;
}) {
  const isFa = lang === "fa";
  const storageKey = `llm-explainer:feedback:${lang}:${sectionId}`;
  const storedVote = useSyncExternalStore(
    subscribeToStorage,
    useCallback(() => readStoredVote(storageKey), [storageKey]),
    () => null,
  );
  const [localVote, setLocalVote] = useState<FeedbackVote | null>(null);
  const [saving, setSaving] = useState(false);

  const vote = localVote ?? storedVote;

  async function submit(nextVote: FeedbackVote) {
    if (vote || saving) return;
    setLocalVote(nextVote);
    setSaving(true);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionId, lang, vote: nextVote }),
      });
      if (!response.ok) throw new Error("Feedback request failed");

      try {
        window.localStorage.setItem(storageKey, nextVote);
      } catch {
        // The vote was recorded even if this browser can't remember it.
      }
    } catch {
      setLocalVote(null);
    } finally {
      setSaving(false);
    }
  }

  const buttonBase =
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold transition-colors disabled:cursor-default";
  const buttonIdle = "text-muted hover:bg-surface-2 hover:text-ink";
  const buttonSelected = "bg-accent-soft text-accent";

  return (
    <div
      role="group"
      aria-label={isFa ? "بازخورد این بخش" : "Feedback for this section"}
      className="mt-3 flex flex-wrap items-center justify-end gap-2 text-[0.72rem] text-muted"
    >
      <span>{isFa ? "این بخش برات مفید بود؟" : "Was this section helpful?"}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-pressed={vote === "up"}
          disabled={vote !== null || saving}
          onClick={() => submit("up")}
          className={`${buttonBase} ${
            vote === "up" ? buttonSelected : buttonIdle
          }`}
        >
          <ThumbIcon />
          {isFa ? "مفید بود" : "Helpful"}
        </button>
        <button
          type="button"
          aria-pressed={vote === "down"}
          disabled={vote !== null || saving}
          onClick={() => submit("down")}
          className={`${buttonBase} ${
            vote === "down" ? buttonSelected : buttonIdle
          }`}
        >
          <ThumbIcon down />
          {isFa ? "مفید نبود" : "Not helpful"}
        </button>
      </div>
    </div>
  );
}
