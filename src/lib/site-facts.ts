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

export const siteFacts = {
  /** Trading name shown in the header, footer, page titles and OG cards. */
  name: TODO,

  /** One line describing what is sold. Used as the default meta description. */
  tagline: TODO,

  /** Longer description for the homepage hero. */
  description: TODO,

  contact: {
    email: TODO,
    phone: TODO,
    /** Full postal address, or TODO if the business does not publish one. */
    address: TODO,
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
} as const;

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
