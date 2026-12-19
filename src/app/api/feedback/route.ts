import {
  FEEDBACK_SECTION_IDS,
  type FeedbackSectionId,
  type FeedbackVote,
} from "@/lib/feedback";
import { readFeedbackData, recordFeedback } from "@/lib/feedbackStore";
import type { Lang } from "@/lib/format";

function isSectionId(value: unknown): value is FeedbackSectionId {
  return (
    typeof value === "string" &&
    (FEEDBACK_SECTION_IDS as readonly string[]).includes(value)
  );
}

function isVote(value: unknown): value is FeedbackVote {
  return value === "up" || value === "down";
}

function isLang(value: unknown): value is Lang {
  return value === "fa" || value === "en";
}

export async function GET() {
  try {
    return Response.json(await readFeedbackData());
  } catch (error) {
    console.error("Failed to read feedback", error);
    return Response.json({ error: "Could not read feedback" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Invalid content type" }, { status: 415 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { sectionId, lang, vote } = payload as Record<string, unknown>;
  if (!isSectionId(sectionId) || !isLang(lang) || !isVote(vote)) {
    return Response.json({ error: "Invalid feedback" }, { status: 400 });
  }

  try {
    await recordFeedback(lang, sectionId, vote);
  } catch (error) {
    console.error("Failed to record feedback", error);
    return Response.json(
      { error: "Could not record feedback" },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
