/**
 * site-facts.ts — the single source of truth for every value repeated across
 * the site. Change it here once and it changes everywhere.
 *
 * RULE: nothing in this file may be invented. Every value is either confirmed
 * by swiss or marked TODO. A TODO is not a bug to be quietly filled in with
 * something plausible — it is a question waiting for an answer.
 */

import { DEMO_CREDENTIALS } from "./env";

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
  pharmacy: PharmacyFacts;
};

/**
 * The regulated credentials of a pharmacy permitted to supply medicines at a
 * distance.
 *
 * These are held to a stricter standard than everything else in this file.
 * A wrong phone number is an inconvenience; a licence number or a BIG number
 * that is wrong — or invented — is a false claim to hold regulatory status,
 * made on a site selling medicines. Each one must be copied from the actual
 * registration, and each stays TODO until it is.
 *
 * Every field here gates a specific piece of the interface. Nothing renders a
 * placeholder in its place: an absent credential means an absent claim.
 */
export type PharmacyFacts = {
  /** Pharmacy licence / registration number, exactly as issued. */
  licenceNumber: string;

  /** The authority that issued it, e.g. the national healthcare inspectorate. */
  licenceAuthority: string;

  /** Name of the pharmacist responsible for dispensing. */
  pharmacistName: string;

  /**
   * The responsible pharmacist's registration number in the national register
   * of healthcare professionals (BIG in the Netherlands).
   */
  pharmacistRegistrationNumber: string;

  /**
   * Your entry on the national register of retailers permitted to sell
   * medicines at a distance.
   *
   * The EU common logo must link here, and a visitor clicking it must land on a
   * government page that lists this exact site. That is the entire mechanism by
   * which the logo means anything, which is why the logo does not render at all
   * until this URL is real — a logo pointing anywhere else is a counterfeit
   * trust mark, not a placeholder.
   */
  registerEntryUrl: string;

  /** Chamber of commerce number (KvK in the Netherlands). */
  chamberOfCommerceNumber: string;

  /** VAT identification number. */
  vatNumber: string;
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
   * Ordinary company registrations — the ones any B2B partner checks before
   * signing. The pharmacy-specific credentials are separate, below.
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

  /**
   * Pharmacy credentials. All TODO until the registration exists.
   *
   * Setting SITE_DEMO_CREDENTIALS=true swaps these for the visibly-fake set
   * below, so the finished layout can be reviewed. It does not make any of
   * them real, and it cannot be combined with indexing.
   */
  pharmacy: DEMO_CREDENTIALS ? demoPharmacyFacts() : realPharmacyFacts(),
};

/** The genuine article: nothing here until the paperwork exists. */
function realPharmacyFacts(): PharmacyFacts {
  return {
    licenceNumber: TODO,
    licenceAuthority: TODO,
    pharmacistName: TODO,
    pharmacistRegistrationNumber: TODO,
    registerEntryUrl: TODO,
    chamberOfCommerceNumber: TODO,
    vatNumber: TODO,
  };
}

/**
 * Visibly fake credentials, for reviewing the populated design only.
 *
 * These are deliberately ugly. A demo licence number that looked like a real
 * licence number would be indistinguishable from a fraudulent one the moment
 * anybody screenshotted the page, so every value here announces itself. If you
 * find yourself wanting to make them prettier, that is precisely the instinct
 * this is guarding against.
 *
 * `registerEntryUrl` stays TODO even in demo mode. There is no such thing as a
 * fake link to a government register: it either points at a real entry listing
 * this site, or the logo it powers must not appear.
 */
function demoPharmacyFacts(): PharmacyFacts {
  return {
    licenceNumber: "DEMO — NOT A REAL LICENCE",
    licenceAuthority: "DEMO — issuing authority not set",
    pharmacistName: "DEMO — no pharmacist appointed",
    pharmacistRegistrationNumber: "DEMO — NOT A REAL BIG NUMBER",
    registerEntryUrl: TODO,
    chamberOfCommerceNumber: "DEMO — NOT A REAL KVK NUMBER",
    vatNumber: "DEMO — NOT A REAL VAT NUMBER",
  };
}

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
