/**
 * The enquiry list.
 *
 * It holds product slugs, not whole products. A slug is stable; a copy of a
 * product record would go stale the moment a price or pack size changed, and a
 * visitor returning next week would be shown yesterday's details.
 *
 * State lives in localStorage rather than React, so it survives a reload and a
 * navigation, and every component reads it through `useSyncExternalStore`. That
 * is the same arrangement as the theme toggle, and for the same reason: copying
 * browser storage into React state inside an effect re-renders the whole page a
 * second time for nothing, and this project's lint rules reject it.
 */

export const ENQUIRY_KEY = "enquiry-slugs";

/** A frozen empty list, returned on the server and whenever storage is unusable. */
const EMPTY: readonly string[] = Object.freeze([]);

const listeners = new Set<() => void>();

/*
 * getSnapshot is called on EVERY render and its result compared with Object.is.
 * Parsing the JSON each time would hand back a brand new array every render,
 * which React reads as "changed", which re-renders, which parses again — an
 * infinite loop. So the parsed value is cached against the exact raw string it
 * came from, and only re-parsed when that string actually differs.
 */
let cachedRaw: string | null = null;
let cachedList: readonly string[] = EMPTY;

function parse(raw: string | null): readonly string[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;
    // Filter to strings: storage is user-writable and a stray value here would
    // crash a render rather than simply being ignored.
    const slugs = value.filter((v): v is string => typeof v === "string");
    return slugs.length > 0 ? Object.freeze(slugs) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(ENQUIRY_KEY);
  } catch {
    // Private browsing can throw. An empty list is the safe reading.
    return null;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeEnquiry(listener: () => void) {
  listeners.add(listener);
  // Keeps every open tab in step.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getEnquirySnapshot(): readonly string[] {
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
export function getEnquiryServerSnapshot(): readonly string[] {
  return EMPTY;
}

function write(slugs: readonly string[]) {
  try {
    window.localStorage.setItem(ENQUIRY_KEY, JSON.stringify(slugs));
  } catch {
    // Private browsing — the list simply will not persist. The in-memory cache
    // below still updates, so the current page stays consistent.
    cachedRaw = JSON.stringify(slugs);
    cachedList = Object.freeze([...slugs]);
  }
  // localStorage does not notify the tab that wrote it, so say so ourselves.
  emit();
}

export function addToEnquiry(slug: string) {
  const current = getEnquirySnapshot();
  if (current.includes(slug)) return;
  write([...current, slug]);
}

export function removeFromEnquiry(slug: string) {
  const current = getEnquirySnapshot();
  if (!current.includes(slug)) return;
  write(current.filter((s) => s !== slug));
}

export function clearEnquiry() {
  write([]);
}
