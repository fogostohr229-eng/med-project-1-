import { isTodo } from "@/lib/site-facts";

/**
 * Renders a fact, or nothing at all if it has not been confirmed yet.
 *
 * Hiding an unconfirmed value keeps the page looking finished while making it
 * impossible to publish something invented. A missing line reads as clean
 * design; a wrong email or licence number does real damage.
 */
export function Fact({ value }: { value: string }) {
  if (isTodo(value)) return null;
  return <>{value}</>;
}

/** True when at least one of the given facts is confirmed. */
export function anyConfirmed(...values: string[]): boolean {
  return values.some((v) => !isTodo(v));
}
