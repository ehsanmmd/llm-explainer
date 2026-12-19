import { promises as fs } from "node:fs";
import path from "node:path";
import type { FeedbackSectionId, FeedbackVote } from "@/lib/feedback";
import type { Lang } from "@/lib/format";

const HASH_KEY = "llm-explainer:feedback";
const DATA_FILE = path.join(process.cwd(), ".data", "feedback.json");

export type FeedbackCounts = Record<string, number>;
export type FeedbackSource = "upstash" | "local";
export type FeedbackData = {
  counts: FeedbackCounts;
  source: FeedbackSource;
};

function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function readLocalCounts(): Promise<FeedbackCounts> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const counts: FeedbackCounts = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const field = key.replace(/^llm-explainer:feedback:/, "");
      const count = Number(value);
      if (Number.isFinite(count)) counts[field] = count;
    }
    return counts;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

export async function recordFeedback(
  lang: Lang,
  sectionId: FeedbackSectionId,
  vote: FeedbackVote,
) {
  const field = `${lang}:${sectionId}:${vote}`;
  const upstash = getUpstashConfig();

  if (upstash) {
    const response = await fetch(
      `${upstash.url}/hincrby/${encodeURIComponent(HASH_KEY)}/${encodeURIComponent(field)}/1`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: "no-store",
      },
    );
    if (!response.ok) {
      throw new Error(`Upstash request failed with ${response.status}`);
    }
    return;
  }

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const counts = await readLocalCounts();
  counts[field] = (counts[field] ?? 0) + 1;

  const stored: Record<string, number> = {};
  for (const [entry, count] of Object.entries(counts)) {
    stored[`llm-explainer:feedback:${entry}`] = count;
  }
  await fs.writeFile(DATA_FILE, `${JSON.stringify(stored, null, 2)}\n`, "utf8");
}

export async function readFeedbackData(): Promise<FeedbackData> {
  const upstash = getUpstashConfig();

  if (upstash) {
    const response = await fetch(
      `${upstash.url}/hgetall/${encodeURIComponent(HASH_KEY)}`,
      {
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: "no-store",
      },
    );
    if (!response.ok) {
      throw new Error(`Upstash request failed with ${response.status}`);
    }

    const body = (await response.json()) as { result?: unknown };
    const counts: FeedbackCounts = {};
    if (Array.isArray(body.result)) {
      for (let index = 0; index + 1 < body.result.length; index += 2) {
        const field = String(body.result[index]);
        const count = Number(body.result[index + 1]);
        if (Number.isFinite(count)) counts[field] = count;
      }
    }
    return { counts, source: "upstash" };
  }

  return { counts: await readLocalCounts(), source: "local" };
}
