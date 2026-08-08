/**
 * site-facts.ts — the single source of truth for every value repeated across
 * the site. Change it here once and it changes everywhere.
 *
 * RULE: nothing in this file may be invented. Every value is either confirmed
 * by swiss or marked TODO. A TODO is not a bug to be quietly filled in with
 * something plausible — it is a question waiting for an answer.
 */

/** Marks a value swiss has not confirmed yet. Never ship one of these live. */
export const TODO = "TODO — confirm with swiss" as const;

export type Todo = typeof TODO;

/** True when a value is still an unconfirmed placeholder. */
export function isTodo(value: string): value is Todo {
  return value === TODO;
}

/**
 * Fields are typed as plain strings rather than inferred literals. Without
 * this, TypeScript narrows an unset field to the TODO literal and then treats
 * the "it has been filled in" branch as unreachable — which broke the floating
 * contact buttons at build time.
 */
export type SiteFacts = {
  name: string;
  tagline: string;
  description: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    whatsapp: string;
    signal: string;
  };
  social: Record<string, string>;
  legalName: string;
  business: {
    companyRegistrationNumber: string;
    gstNumber: string;
    foundedYear: string;
  };
};

export const siteFacts: SiteFacts = {
  /**
   * Trading name shown in the header, footer, page titles and OG cards.
   *
   * PLACEHOLDER — this is a working name so nothing renders broken. Replace it
   * with the real one and it changes everywhere in a single edit.
   */
  name: "MediMarket",

  /** One line describing what is sold. Used as the default meta description. */
  tagline:
    "Medicines and health products from trusted companies, all in one place.",

  /** Longer description for the homepage hero. */
  description: TODO,

  contact: {
    email: TODO,
    phone: TODO,
    /** Full postal address, or TODO if the business does not publish one. */
    address: TODO,

    /**
     * WhatsApp number in full international format, digits only, no plus or
     * spaces — e.g. "31612345678". Used to build the wa.me link.
     *
     * ⚠️ DEMO PLACEHOLDER — REPLACE BEFORE THIS SITE IS SHOWN TO CUSTOMERS.
     *
     * 44 7700 900xxx is Ofcom's reserved drama range: those numbers are
     * permanently unassigned and cannot be issued to anybody. That is the whole
     * reason this one is here rather than a plausible-looking number — the
     * button is visible for the demo, and tapping it cannot reach a stranger.
     * A made-up number that happened to be real would send a customer's message
     * to whoever owns it.
     */
    whatsapp: "447700900123",

    /**
     * Signal number in full international format including the plus,
     * e.g. "+31612345678".
     *
     * ⚠️ DEMO PLACEHOLDER — same reserved range, same rule. Replace it.
     */
    signal: "+447700900124",
  },

  /** Social profiles. Only add a URL swiss has confirmed exists. */
  social: {} as Record<string, string>,

  /**
   * Legal entity name for the copyright line and structured data. Often
   * differs from the trading name.
   */
  legalName: TODO,

  /**
   * Company details.
   *
   * swiss's business is an agency that helps medicine companies grow — it does
   * not dispense or sell medicines directly, so no drug licence or registered
   * pharmacist applies to us. These are the ordinary company registrations a
   * B2B partner checks before signing.
   *
   * Every one must come from the actual registration documents. Never type a
   * plausible-looking number here.
   */
  business: {
    /** Registered company / firm number, exactly as issued. */
    companyRegistrationNumber: TODO,
    /** GST or equivalent tax registration. */
    gstNumber: TODO,
    /** Year the business started trading. */
    foundedYear: TODO,
  },
};

/** Every unconfirmed fact, so the build and the preview page can list them. */
export function outstandingFacts(): string[] {
  const out: string[] = [];

  const walk = (value: unknown, path: string) => {
    if (typeof value === "string") {
      if (isTodo(value)) out.push(path);
      return;
    }
    if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        walk(child, path ? `${path}.${key}` : key);
      }
    }
  };

  walk(siteFacts, "");
  return out;
}

/** The current year, for the footer copyright line. */
export function currentYear(): number {
  return new Date().getFullYear();
}
