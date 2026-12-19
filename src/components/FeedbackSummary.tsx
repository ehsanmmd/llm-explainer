import { SECTION_LABELS } from "@/lib/content";
import { FEEDBACK_SECTION_IDS } from "@/lib/feedback";
import type { FeedbackData } from "@/lib/feedbackStore";
import { formatNumber, formatPct, type Lang } from "@/lib/format";

function Stat({
  label,
  value,
  accent = false,
  lang,
}: {
  label: string;
  value: number;
  accent?: boolean;
  lang: Lang;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-3">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p
        className={`mt-1 text-2xl font-extrabold tracking-tight ${
          accent ? "text-accent" : "text-ink"
        }`}
      >
        {formatNumber(value, lang)}
      </p>
    </div>
  );
}

export function FeedbackSummary({
  lang,
  data,
}: {
  lang: Lang;
  data: FeedbackData;
}) {
  const isFa = lang === "fa";
  const rows = FEEDBACK_SECTION_IDS.map((id) => {
    const up = data.counts[`${lang}:${id}:up`] ?? 0;
    const down = data.counts[`${lang}:${id}:down`] ?? 0;
    const total = up + down;
    const pct = total > 0 ? Math.round((up / total) * 100) : null;
    return { id, label: SECTION_LABELS[lang][id], up, down, total, pct };
  });

  const totalUp = rows.reduce((sum, row) => sum + row.up, 0);
  const totalDown = rows.reduce((sum, row) => sum + row.down, 0);
  const total = totalUp + totalDown;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat
          label={isFa ? "کل رأی ها" : "Total votes"}
          value={total}
          lang={lang}
        />
        <Stat
          label={isFa ? "مفید بود" : "Helpful"}
          value={totalUp}
          accent
          lang={lang}
        />
        <Stat
          label={isFa ? "مفید نبود" : "Not helpful"}
          value={totalDown}
          lang={lang}
        />
      </div>

      {total === 0 && (
        <p className="rounded-xl border border-dashed border-border bg-surface-2 px-4 py-3 text-sm leading-loose text-muted">
          {isFa
            ? "هنوز رأی ای ثبت نشده. کافیه تو صفحهٔ اصلی روی یکی از دکمه های «مفید بود / مفید نبود» کلیک کنی."
            : "No votes yet. Just click one of the “Helpful / Not helpful” buttons on the main page."}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-surface-2 text-xs text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-semibold">
                  {isFa ? "بخش" : "Section"}
                </th>
                <th className="px-4 py-3 text-center font-semibold">
                  {isFa ? "مفید بود" : "Helpful"}
                </th>
                <th className="px-4 py-3 text-center font-semibold">
                  {isFa ? "مفید نبود" : "Not helpful"}
                </th>
                <th className="px-4 py-3 text-center font-semibold">
                  {isFa ? "درصد مفید" : "% helpful"}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium text-ink">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-center text-muted">
                    {formatNumber(row.up, lang)}
                  </td>
                  <td className="px-4 py-3 text-center text-muted">
                    {formatNumber(row.down, lang)}
                  </td>
                  <td className="px-4 py-3 text-center text-muted">
                    {row.pct === null ? "—" : formatPct(row.pct, lang)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs leading-loose text-muted">
        {data.source === "upstash"
          ? isFa
            ? "منبع داده ها: Upstash Redis"
            : "Data source: Upstash Redis"
          : isFa
            ? "منبع داده ها: فایل لوکال .data/feedback.json"
            : "Data source: local .data/feedback.json file"}
      </p>
    </div>
  );
}
