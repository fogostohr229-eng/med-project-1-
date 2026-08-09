import { DEMO_CREDENTIALS } from "@/lib/env";
import { copy } from "@/dictionaries";

/**
 * The band that sits above the header whenever demo credentials are switched on.
 *
 * It exists so that the populated design can be reviewed without any screenshot
 * of it ever being mistakable for a registered pharmacy. That is the whole
 * bargain: you get to see the layout with content in it, and in exchange the
 * page says loudly and permanently that the content is fake.
 *
 * Deliberately not dismissible, and deliberately not subtle. A quiet, closable
 * notice would be gone from every screenshot after the first click, which
 * defeats the point of it existing.
 */
export function DemoCredentialsBanner() {
  if (!DEMO_CREDENTIALS) return null;

  return (
    <div
      role="region"
      aria-label={copy.pharmacy.demoBannerTitle}
      className="border-b"
      style={{
        backgroundColor: "var(--warn-bg)",
        borderColor: "var(--warn-line)",
        color: "var(--warn-text)",
      }}
    >
      <div className="container-page flex flex-col gap-1 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            style={{ flexShrink: 0 }}
          >
            <path d="M12 9v5" />
            <path d="M12 17.5v.01" />
            <path d="M10.3 3.9 1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3l-8.5-14.5a2 2 0 0 0-3.4 0z" />
          </svg>
          {copy.pharmacy.demoBannerTitle}
        </p>
        <p className="text-sm">{copy.pharmacy.demoBannerBody}</p>
      </div>
    </div>
  );
}
