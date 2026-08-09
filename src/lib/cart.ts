/**
 * The cart.
 *
 * It holds product slugs and quantities, not whole products. A slug is stable;
 * a copy of a product record would go stale the moment a price or pack size
 * changed, and a visitor returning next week would be shown yesterday's
 * details.
 *
 * State lives in localStorage rather than React, so it survives a reload and a
 * navigation, and every component reads it through `useSyncExternalStore`. That
 * is the same arrangement as the theme toggle, and for the same reason: copying
 * browser storage into React state inside an effect re-renders the whole page a
 * second time for nothing, and this project's lint rules reject it.
 *
 * ── QUANTITIES, AND THE OLD FORMAT ───────────────────────────────────────────
 *
 * This started as a plain array of slugs. Quantities arrived with "buy 4, get 1
 * free", which cannot mean anything without them. `parse` still accepts the old
 * shape and reads each slug as quantity 1, so a returning visitor keeps the
 * basket they left rather than finding it mysteriously emptied. Do not remove
 * that branch — the old format is sitting in real browsers.
 */

export const CART_KEY = "cart-slugs";

export type CartEntry = { slug: string; quantity: number };

/** A frozen empty list, returned on the server and whenever storage is unusable. */
const EMPTY: readonly CartEntry[] = Object.freeze([]);

/** Nobody needs 500 boxes of anything, and an unbounded number breaks layouts. */
const MAX_QUANTITY = 99;

const listeners = new Set<() => void>();

/*
 * getSnapshot is called on EVERY render and its result compared with Object.is.
 * Parsing the JSON each time would hand back a brand new array every render,
 * which React reads as "changed", which re-renders, which parses again — an
 * infinite loop. So the parsed value is cached against the exact raw string it
 * came from, and only re-parsed when that string actually differs.
 */
let cachedRaw: string | null = null;
let cachedList: readonly CartEntry[] = EMPTY;

function clampQuantity(value: unknown): number {
  const n = typeof value === "number" ? Math.floor(value) : 1;
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(n, MAX_QUANTITY);
}

function parse(raw: string | null): readonly CartEntry[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;

    const entries: CartEntry[] = [];
    for (const row of value) {
      // The old format: a bare slug string.
      if (typeof row === "string") {
        entries.push({ slug: row, quantity: 1 });
        continue;
      }
      // The current format. Storage is user-writable, so nothing is trusted.
      if (row && typeof row === "object" && !Array.isArray(row)) {
        const slug = (row as { slug?: unknown }).slug;
        if (typeof slug !== "string" || slug === "") continue;
        entries.push({
          slug,
          quantity: clampQuantity((row as { quantity?: unknown }).quantity),
        });
      }
    }

    return entries.length > 0 ? Object.freeze(entries) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(CART_KEY);
  } catch {
    // Private browsing can throw. An empty list is the safe reading.
    return null;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeCart(listener: () => void) {
  listeners.add(listener);
  // Keeps every open tab in step.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getCartSnapshot(): readonly CartEntry[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedList = parse(raw);
  }
  return cachedList;
}

/**
 * The server has no idea what is in this visitor's list, so it renders an empty
 * one. React uses this for hydration too, which is why the count in the header
 * appears a moment after the page rather than flickering from a wrong number.
 */
export function getCartServerSnapshot(): readonly CartEntry[] {
  return EMPTY;
}

function write(entries: readonly CartEntry[]) {
  const payload = JSON.stringify(entries);
  try {
    window.localStorage.setItem(CART_KEY, payload);
  } catch {
    // Private browsing — the list simply will not persist. The in-memory cache
    // below still updates, so the current page stays consistent.
    cachedRaw = payload;
    cachedList = Object.freeze([...entries]);
  }
  // localStorage does not notify the tab that wrote it, so say so ourselves.
  emit();
}

/** True when the slug is in the basket at any quantity. */
export function isInCart(entries: readonly CartEntry[], slug: string): boolean {
  return entries.some((e) => e.slug === slug);
}

/** Total units, which is what the header badge counts. */
export function cartCount(entries: readonly CartEntry[]): number {
  return entries.reduce((sum, e) => sum + e.quantity, 0);
}

export function quantityOf(
  entries: readonly CartEntry[],
  slug: string,
): number {
  return entries.find((e) => e.slug === slug)?.quantity ?? 0;
}

/** Adds one, or increases an existing line by one. */
export function addToCart(slug: string) {
  const current = getCartSnapshot();
  const existing = current.find((e) => e.slug === slug);
  if (!existing) {
    write([...current, { slug, quantity: 1 }]);
    return;
  }
  setQuantity(slug, existing.quantity + 1);
}

/**
 * Sets an exact quantity. Zero or less removes the line — the quantity stepper
 * on the cart page decrements down to nothing, and a line sitting at zero would
 * be a row the customer cannot get rid of.
 */
export function setQuantity(slug: string, quantity: number) {
  const current = getCartSnapshot();
  if (quantity < 1) {
    removeFromCart(slug);
    return;
  }
  const next = clampQuantity(quantity);
  write(current.map((e) => (e.slug === slug ? { ...e, quantity: next } : e)));
}

export function removeFromCart(slug: string) {
  const current = getCartSnapshot();
  if (!isInCart(current, slug)) return;
  write(current.filter((e) => e.slug !== slug));
}

export function clearCart() {
  write([]);
}
