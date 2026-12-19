export const FEEDBACK_SECTION_IDS = [
  "tokens",
  "ids",
  "embedding",
  "distributional",
  "contextual",
  "attention",
  "qkv",
  "position",
  "mlp",
  "transformer",
  "training",
  "learns",
  "parameters",
  "pipeline",
  "knowledge",
  "context-window",
  "understanding",
] as const;

export type FeedbackSectionId = (typeof FEEDBACK_SECTION_IDS)[number];
export type FeedbackVote = "up" | "down";
