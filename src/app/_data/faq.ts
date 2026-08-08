import type { Localized } from "./products";

/**
 * Frequently asked questions — content as data, so the page and the FAQPage
 * structured data are generated from one list and cannot disagree.
 *
 * ⚠️ EVERY ANSWER HERE MUST BE TRUE OF THE SITE AS IT ACTUALLY IS.
 *
 * These questions are deliberately about how the site works — the catalogue,
 * the prescription marking, what sending a cart does, what is stored in the browser.
 * All of that is verifiable by reading the code.
 *
 * There are deliberately NO questions about delivery times, delivery costs,
 * payment methods, returns or refunds. Those are business policies swiss has not
 * set, and a plausible-sounding answer to "how long does delivery take" is an
 * invented promise to a customer — and, once this site is indexed, a promise
 * Google would show directly in the search results.
 */
export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
};

export const faqs: FaqItem[] = [
  {
    id: "what-is-this",
    question: {
      en: "What is this site?",
      de: "Was ist diese Website?",
    },
    answer: {
      en: "It brings the ranges of several medicine companies together in one catalogue, so you can look in one place instead of checking each company separately. You can browse everything, see what each product is and what it costs, and ask us about anything.",
      de: "Sie führt die Sortimente mehrerer Arzneimittelhersteller in einem Katalog zusammen, sodass Sie an einer Stelle suchen können, statt jeden Hersteller einzeln zu prüfen. Sie können alles durchstöbern, sehen, was ein Produkt ist und was es kostet, und uns zu allem eine Frage stellen.",
    },
  },
  {
    id: "prescription-marking",
    question: {
      en: "What does “prescription required” mean on a listing?",
      de: "Was bedeutet „verschreibungspflichtig“ bei einem Artikel?",
    },
    answer: {
      en: "It means that item can only be supplied against a valid prescription. The marking comes from the manufacturer's own classification, and it is shown on the listing itself so you find out while you are browsing rather than at the end of an order.",
      de: "Der Artikel kann nur gegen ein gültiges Rezept abgegeben werden. Die Kennzeichnung folgt der Einstufung des Herstellers und steht direkt am Artikel, damit Sie es schon beim Stöbern erfahren und nicht erst am Ende einer Bestellung.",
    },
  },
  {
    id: "where-info-comes-from",
    question: {
      en: "Where does the product information come from?",
      de: "Woher stammen die Produktangaben?",
    },
    answer: {
      en: "From the company that makes the product, reproduced as they publish it rather than rewritten by us. It is not medical advice and does not replace a pharmacist or a doctor — always read the packaging and the leaflet that comes with a product.",
      de: "Vom Hersteller des Produkts, unverändert so wiedergegeben, wie er sie veröffentlicht, und nicht von uns umformuliert. Sie sind keine medizinische Beratung und ersetzen weder Apotheker noch Arzt – lesen Sie stets die Packung und die beiliegende Gebrauchsinformation.",
    },
  },
  {
    id: "what-happens-when-i-order",
    question: {
      en: "What happens when I send my cart?",
      de: "Was passiert, wenn ich meinen Warenkorb sende?",
    },
    answer: {
      en: "No payment is taken on this site. Pressing send opens your own email app or WhatsApp with your cart already written out, so you can see exactly what is going and change it first. We reply with availability and the next steps — nothing is reserved, charged or dispatched until that is agreed with you.",
      de: "Auf dieser Website wird keine Zahlung entgegengenommen. Beim Senden öffnet sich Ihr eigenes E-Mail-Programm oder WhatsApp mit Ihrem bereits ausgeschriebenen Warenkorb – Sie sehen also genau, was gesendet wird, und können es vorher ändern. Wir antworten mit Verfügbarkeit und den nächsten Schritten; bis zur Abstimmung mit Ihnen wird nichts reserviert, berechnet oder versandt.",
    },
  },
  {
    id: "do-i-need-an-account",
    question: {
      en: "Do I need an account?",
      de: "Brauche ich ein Benutzerkonto?",
    },
    answer: {
      en: "No. There are no accounts and no sign-in. Your cart is kept in your own browser, which is why it is still there if you reload the page and gone if you clear your browser data.",
      de: "Nein. Es gibt keine Benutzerkonten und keine Anmeldung. Ihr Warenkorb wird in Ihrem eigenen Browser gespeichert – deshalb ist sie nach einem Neuladen noch da und verschwunden, wenn Sie Ihre Browserdaten löschen.",
    },
  },
  {
    id: "tracking",
    question: {
      en: "Do you track me or use cookies?",
      de: "Werde ich getrackt oder werden Cookies gesetzt?",
    },
    answer: {
      en: "No. There is no analytics, no advertising and no tracking of any kind, and the site sets no cookies. It stores three settings in your browser — light or dark mode, whether you dismissed the German prompt, and your cart — and none of them leaves your device.",
      de: "Nein. Es gibt keine Analyse-Werkzeuge, keine Werbung und kein Tracking, und die Website setzt keine Cookies. Sie speichert drei Einstellungen in Ihrem Browser – helle oder dunkle Ansicht, ob Sie den Hinweis auf die deutsche Fassung weggeklickt haben, und Ihren Warenkorb – und keine davon verlässt Ihr Gerät.",
    },
  },
  {
    id: "languages",
    question: {
      en: "Is the whole site available in German?",
      de: "Gibt es die gesamte Website auf Deutsch?",
    },
    answer: {
      en: "Yes. Every page exists in both English and German, including every product page, and the switch in the header takes you to the same page in the other language rather than back to the homepage.",
      de: "Ja. Jede Seite gibt es auf Deutsch und auf Englisch, einschließlich jeder Produktseite. Der Umschalter in der Kopfzeile bringt Sie zur selben Seite in der anderen Sprache und nicht zurück zur Startseite.",
    },
  },
];
