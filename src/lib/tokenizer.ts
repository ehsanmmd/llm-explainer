export type TokenPiece = {
  id: number | null;
  text: string;
};

export const TOKEN_COLORS = [
  "tok1",
  "tok2",
  "tok3",
  "tok4",
  "tok5",
  "tok6",
] as const;

const EN_COMMON = new Set([
  "the",
  "a",
  "an",
  "is",
  "am",
  "are",
  "was",
  "were",
  "be",
  "this",
  "that",
  "these",
  "those",
  "how",
  "you",
  "we",
  "they",
  "he",
  "she",
  "it",
  "of",
  "in",
  "on",
  "at",
  "to",
  "for",
  "and",
  "or",
  "but",
  "not",
  "very",
  "so",
  "do",
  "does",
  "did",
  "with",
  "as",
  "by",
  "from",
  "about",
  "today",
  "nice",
  "good",
  "world",
  "hello",
  "text",
  "sample",
  "token",
  "tokens",
  "world's",
]);

/**
 * A simplified, teaching-oriented approximation of subword tokenization.
 * It is script-aware: common short English words stay whole (closer to how real
 * BPE tokenizers behave, since they were trained mostly on English), while
 * Persian/Arabic-script text is fragmented more aggressively — reflecting how,
 * in real tokenizers, non-Latin scripts often cost more tokens per character.
 *
 * This is NOT a real BPE tokenizer and token boundaries differ from any specific
 * production model.
 */
export function approximateTokenize(text: string): string[] {
  if (!text.trim()) return [];

  const pieces = text.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]+|\s+/gu) ?? [];
  const tokens: string[] = [];

  for (const piece of pieces) {
    if (/^\s+$/.test(piece)) {
      tokens.push(piece);
      continue;
    }

    if (/^[\p{L}\p{N}]+$/u.test(piece)) {
      const isPersian = /[\u0600-\u06FF]/.test(piece);

      if (isPersian) {
        let i = 0;
        while (i < piece.length) {
          const len = Math.min(2, piece.length - i);
          tokens.push(piece.slice(i, i + len));
          i += len;
        }
      } else if (EN_COMMON.has(piece.toLowerCase()) || piece.length <= 3) {
        tokens.push(piece);
      } else {
        let i = 0;
        while (i < piece.length) {
          const len = Math.min(4, piece.length - i);
          tokens.push(piece.slice(i, i + len));
          i += len;
        }
      }
    } else {
      tokens.push(piece);
    }
  }

  return tokens.filter((token) => token.length > 0);
}

export function countVisibleTokens(tokens: string[]): number {
  return tokens.filter((token) => !/^\s+$/.test(token)).length;
}

export function euclidean(a: number[], b: number[]): number {
  return Math.sqrt(a.reduce((sum, value, index) => sum + (value - b[index]) ** 2, 0));
}
