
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
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    id: "what-is-this",
    question: "What is this site?",
    answer: "It brings the ranges of several medicine companies together in one catalogue, so you can look in one place instead of checking each company separately. You can browse everything, see what each product is and what it costs, and ask us about anything.",
  },
  {
    id: "prescription-marking",
    question: "What does “prescription required” mean on a listing?",
    answer: "It means that item can only be supplied against a valid prescription. The marking comes from the manufacturer's own classification, and it is shown on the listing itself so you find out while you are browsing rather than at the end of an order.",
  },
  {
    id: "where-info-comes-from",
    question: "Where does the product information come from?",
    answer: "From the company that makes the product, reproduced as they publish it rather than rewritten by us. It is not medical advice and does not replace a pharmacist or a doctor — always read the packaging and the leaflet that comes with a product.",
  },
  {
    id: "what-happens-when-i-order",
    question: "What happens when I send my cart?",
    answer: "No payment is taken on this site. Pressing send opens your own email app or WhatsApp with your cart already written out, so you can see exactly what is going and change it first. We reply with availability and the next steps — nothing is reserved, charged or dispatched until that is agreed with you.",
  },
  {
    id: "do-i-need-an-account",
    question: "Do I need an account?",
    answer: "No. There are no accounts and no sign-in. Your cart is kept in your own browser, which is why it is still there if you reload the page and gone if you clear your browser data.",
  },
  {
    id: "tracking",
    question: "Do you track me or use cookies?",
    answer: "No. There is no analytics, no advertising and no tracking of any kind, and the site sets no cookies. It stores two settings in your browser — light or dark mode, and your cart — and neither leaves your device.",
  },
];
