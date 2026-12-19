export type Lang = "fa" | "en";

const PERSIAN_DIGITS = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
] as const;

export function toFa(value: string | number) {
  return String(value).replace(
    /\d/g,
    (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit,
  );
}

export function formatNumber(value: string | number, lang: Lang = "fa") {
  return lang === "fa" ? toFa(value) : String(value);
}

export function formatDecimal(value: number, lang: Lang, digits = 2) {
  const text = value.toFixed(digits);
  return lang === "fa" ? toFa(text).replace(".", "٫") : text;
}

export function formatPct(value: string | number, lang: Lang) {
  return `${formatNumber(value, lang)}${lang === "fa" ? "٪" : "%"}`;
}
