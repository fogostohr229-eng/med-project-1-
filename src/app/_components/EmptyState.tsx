import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * The one empty state. Empty states are designed, not blank.
 *
 * It says plainly that there is nothing here yet and what is needed to fill
 * it — rather than showing a fake skeleton, a spinner that never resolves, or
 * invented sample content that someone might mistake for real.
 */
export function EmptyState({
  locale,
  title,
  body,
  needed,
}: {
  locale: Locale;
  title: string;
  body: string;
  needed?: string[];
}) {
  const dict = getDictionary(locale);

  return (
    <div
      className="rounded-[var(--radius-lg)] border border-dashed px-6 py-12 text-center sm:px-10 sm:py-16"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--surface)",
      }}
    >
      <h2 className="text-xl">{title}</h2>

      <p
        className="mx-auto mt-3 max-w-prose text-balance"
        style={{ color: "var(--text-muted)" }}
      >
        {body}
      </p>

      {needed?.length ? (
        <>
          <p
            className="mt-8 mb-3 text-sm font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-subtle)" }}
          >
            {dict.common.neededToFill}
          </p>
          <ul className="mx-auto flex max-w-lg flex-col gap-2 text-left">
            {needed.map((item) => (
              <li
                key={item}
                className="rounded-[var(--radius)] border px-3.5 py-2.5 text-sm"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-raised)",
                  color: "var(--text-muted)",
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
