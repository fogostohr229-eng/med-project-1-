"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Measures every route for horizontal overflow.
 *
 * ── HOW IT WORKS ─────────────────────────────────────────────────────────────
 *
 * One hidden iframe, reused. For each route × width it sets the frame's width,
 * loads the page, waits for layout, then compares `documentElement.scrollWidth`
 * with the frame's own width. Anything wider means the page scrolls sideways,
 * which §1 forbids outright.
 *
 * When a page fails it walks the DOM for the elements whose right edge sits
 * beyond the viewport and names the worst offenders, so the report says *what*
 * to fix rather than only *where*. An element that is inside a legitimate
 * `.scroll-x` box is skipped — that is the sanctioned way to carry something
 * wide, and flagging it would train people to ignore the report.
 *
 * Same-origin iframes are what makes this possible with no dependency and no
 * headless browser: the checker can read straight into the loaded document.
 *
 * ── WHY NOT A UNIT TEST ──────────────────────────────────────────────────────
 *
 * Overflow is a property of real layout — fonts, wrapping, the actual width of
 * the word "Parasite treatment" in the actual typeface. Nothing short of a real
 * browser laying out the real page can tell you about it, which is why the fault
 * this was written for passed types, lint and the build without complaint.
 */

type Result = {
  route: string;
  width: number;
  scrollWidth: number;
  culprits: string[];
};

/** The widths from §1. */
const WIDTHS = [360, 390, 768, 1440];

/** A short, recognisable description of an element for the report. */
function describe(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const cls =
    typeof el.className === "string" && el.className.trim() !== ""
      ? `.${el.className.trim().split(/\s+/).slice(0, 3).join(".")}`
      : "";
  const text = (el.textContent ?? "").trim().slice(0, 40);
  return `${tag}${cls}${text ? ` — “${text}”` : ""}`;
}

export function LayoutCheck({ routes }: { routes: string[] }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState("");
  const [failures, setFailures] = useState<Result[]>([]);
  const [checked, setChecked] = useState(0);
  const [finished, setFinished] = useState(false);

  const measure = useCallback(
    (route: string, width: number) =>
      new Promise<Result | null>((resolve) => {
        const frame = frameRef.current;
        if (!frame) {
          resolve(null);
          return;
        }

        frame.style.width = `${width}px`;

        const onLoad = () => {
          frame.removeEventListener("load", onLoad);

          // Two frames of grace: the first paint can be pre-layout, and any
          // client component in the page has not hydrated yet.
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              const doc = frame.contentDocument;
              const win = frame.contentWindow;
              if (!doc || !win) {
                resolve(null);
                return;
              }

              const scrollWidth = doc.documentElement.scrollWidth;
              // A pixel of tolerance: sub-pixel rounding on a scaled display
              // reports 360.5 on a page that is fine.
              if (scrollWidth <= width + 1) {
                resolve(null);
                return;
              }

              const culprits: string[] = [];
              for (const el of Array.from(doc.body.querySelectorAll("*"))) {
                const rect = el.getBoundingClientRect();
                if (rect.right <= width + 1) continue;
                // Inside a sanctioned horizontal scroller — allowed by §1.
                if (el.closest(".scroll-x")) continue;
                // Only the outermost offender in a chain is useful; its
                // children are wide because it is.
                if (culprits.length && el.parentElement?.closest("*")) {
                  const parentWide = Array.from(
                    doc.body.querySelectorAll("*"),
                  ).some(
                    (other) =>
                      other !== el &&
                      other.contains(el) &&
                      other.getBoundingClientRect().right > width + 1 &&
                      !other.closest(".scroll-x"),
                  );
                  if (parentWide) continue;
                }
                culprits.push(describe(el));
                if (culprits.length >= 4) break;
              }

              resolve({ route, width, scrollWidth, culprits });
            }),
          );
        };

        frame.addEventListener("load", onLoad);
        frame.src = route;
      }),
    [],
  );

  async function run() {
    setRunning(true);
    setFinished(false);
    setFailures([]);
    setChecked(0);

    const found: Result[] = [];
    let done = 0;

    for (const route of routes) {
      for (const width of WIDTHS) {
        setProgress(`${route} at ${width}px`);
        const result = await measure(route, width);
        if (result) found.push(result);
        done += 1;
        setChecked(done);
      }
    }

    setFailures(found);
    setProgress("");
    setRunning(false);
    setFinished(true);
  }

  /*
   * `?auto=1` starts the run without a click.
   *
   * A headless browser can take a screenshot but cannot press a button, so
   * without this the check could only ever be run by a person sitting at the
   * page — which is exactly the kind of step that stops happening. With it the
   * same check can be driven from a script or a CI job later.
   */
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    if (!new URLSearchParams(window.location.search).has("auto")) return;
    started.current = true;
    // The rule against setting state from an effect exists to stop a render
    // triggering a second render for nothing. This is the other case: a
    // deliberate one-shot kickoff of an async job, guarded by a ref so it can
    // only ever happen once, on a page that is never shown to a visitor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = routes.length * WIDTHS.length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="btn btn-primary"
        >
          {running ? "Checking…" : `Check ${routes.length} routes`}
        </button>

        <p className="text-sm" style={{ color: "var(--text-subtle)" }}>
          {running
            ? `${checked} of ${total} — ${progress}`
            : `${routes.length} routes × ${WIDTHS.join(", ")}px`}
        </p>
      </div>

      {finished ? (
        failures.length === 0 ? (
          <div className="card">
            <p className="font-semibold" style={{ color: "var(--stock-in)" }}>
              No page scrolls sideways at any checked width.
            </p>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              {total} checks passed. This does not mean the pages look good —
              only that nothing overflows. Still look at them (§1, §12).
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {failures.map((failure) => (
              <li
                key={`${failure.route}-${failure.width}`}
                className="card"
                style={{ borderColor: "var(--stock-out)" }}
              >
                <p className="font-semibold" style={{ color: "var(--stock-out)" }}>
                  {failure.route} at {failure.width}px — content is{" "}
                  {failure.scrollWidth}px wide
                </p>
                {failure.culprits.length > 0 ? (
                  <ul
                    className="mt-3 flex flex-col gap-1 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {failure.culprits.map((culprit) => (
                      <li key={culprit} className="font-mono text-xs">
                        {culprit}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        )
      ) : null}

      {/* The frame everything is measured in. Kept in the document rather than
          created per check so the browser reuses one process. */}
      <iframe
        ref={frameRef}
        title="Layout check frame"
        style={{
          width: "360px",
          height: "760px",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          // Visible on purpose: watching pages flick past at 360px is itself
          // the fastest way to spot something that measures fine and looks wrong.
          display: running ? "block" : "none",
        }}
      />
    </div>
  );
}
