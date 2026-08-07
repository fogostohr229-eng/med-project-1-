import { isTodo } from "@/lib/site-facts";

/**
 * Renders a confirmed fact, or a visibly-marked gap when swiss has not
 * confirmed it yet.
 *
 * The point is that an unconfirmed value can never be mistaken for real copy —
 * on screen or in a screenshot. Nothing gets quietly filled in with something
 * plausible.
 */
export function Fact({ value, fallback }: { value: string; fallback: string }) {
  if (!isTodo(value)) return <>{value}</>;

  return (
    <span
      className="rounded-[var(--radius-sm)] border border-dashed px-1.5 py-0.5 text-[0.9em]"
      style={{
        borderColor: "var(--border-strong)",
        color: "var(--text-subtle)",
      }}
      title="Placeholder — waiting on swiss to confirm this"
    >
      {fallback}
    </span>
  );
}
