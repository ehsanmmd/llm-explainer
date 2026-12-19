import { TOKEN_COLORS, type TokenPiece } from "@/lib/tokenizer";

function formatTokenText(text: string) {
  if (text === "" || text.includes("\uFFFD")) return "…";
  return text
    .replace(/ /g, "·")
    .replace(/\t/g, "⇥")
    .replace(/\n/g, "↵");
}

export function TokenChips({
  tokens,
  showIds = true,
}: {
  tokens: TokenPiece[];
  showIds?: boolean;
}) {
  return (
    <>
      {tokens.map((token, index) => {
        const color = TOKEN_COLORS[index % TOKEN_COLORS.length];
        const isPartial = token.text === "" || token.text.includes("\uFFFD");
        const isWhitespaceOnly = /^\s+$/.test(token.text);
        const label = isPartial
          ? "بخشی از یک کاراکتر"
          : isWhitespaceOnly
            ? "فاصله یا خط جدید"
            : token.text;

        return (
          <span
            key={`${index}-${token.id ?? token.text}`}
            className="token-chip token-chip-rich"
            style={{ background: `var(--${color})` }}
            title={
              token.id !== null
                ? `توکن ${JSON.stringify(token.text)} — ID ${token.id}`
                : undefined
            }
            aria-label={
              token.id !== null ? `${label}، شناسه ${token.id}` : label
            }
          >
            <span
              dir="auto"
              className={isPartial ? "text-muted" : undefined}
            >
              {formatTokenText(token.text)}
            </span>
            {showIds && token.id !== null && (
              <span dir="ltr" className="token-chip-id">
                {token.id}
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}
