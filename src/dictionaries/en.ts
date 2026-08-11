/**
 * Every visible string on the site.
 *
 * Nothing user-facing is typed into a component, so the whole voice of the site
 * can be read, reviewed and rewritten in this one file — and building the next
 * country's site is a copy of this repo with this file rewritten, rather than a
 * hunt for hard-coded English through forty page files.
 */
export const en = {
  nav: {
    home: "Home",
    products: "Products",
    about: "About",
    blog: "Blog",
    faq: "FAQ",
    contact: "Contact",
    imprint: "Imprint",
    privacy: "Privacy",
    terms: "Terms",
  },

  common: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    footerNav: "Footer",
    allRightsReserved: "All rights reserved.",
    prescriptionRequired: "Prescription required",
    product: "product",
    products: "products",
    breadcrumb: "Breadcrumb",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    manufacturerInfo:
      "Product information supplied by the manufacturer appears here.",
    neededToFill: "Needed to fill this page",

    /**
     * Availability. Worded as a report of what the warehouse says, never as a
     * delivery promise — "In stock" is a fact about a shelf, "ships today" is a
     * policy nobody has set (§14).
     */
    stockIn: "In stock",
    stockLow: "Low stock",
    /** Rendered in caps by the badge; sentence case in the details table. */
    stockOut: "Sold out",
    stockUnknown: "Availability on request",

    /**
     * The multibuy badge. Short because it sits on a card corner — the full
     * terms are on the product page and in the hero carousel.
     */
    multibuyBadge: "4 + 1 FREE",
    multibuyExplainer:
      "Buy 4 of this product and a 5th is added free. The basket applies it automatically.",
  },

  /**
   * Payment methods.
   *
   * The scheme NAMES are text. The card-scheme, Google Pay, iDEAL and
   * Bancontact marks are trademarks licensed to merchants who actually accept
   * them — drawing lookalikes would be the same counterfeit-trust-mark problem
   * as the EU pharmacy logo (§2a). Each scheme supplies official assets once
   * the merchant account exists, and they drop straight into `PaymentIcon`.
   *
   * The glyph beside each name is ours and draws the KIND of payment — a card,
   * a phone, a coin, a bank — so the row has weight without borrowing anyone's
   * badge.
   */
  payments: {
    heading: "Ways to pay",
    lead: "Choose at checkout. We send a secure payment link with your order confirmation.",
    ideal: "iDEAL",
    bancontact: "Bancontact",
    card: "Card",
    cardNote: "Visa, Mastercard, Maestro",
    googlePay: "Google Pay",
    crypto: "Crypto",
    cryptoNote: "BTC, ETH, USDT and 400+ more",
    bankTransfer: "Bank transfer",
    bankTransferNote: "IBAN, SEPA",
    whatsapp: "WhatsApp",
    whatsappNote: "Arrange it in chat",
    /**
     * Sits under the row.
     *
     * This used to end "Nothing is charged on this website." Every word of it
     * was true and swiss was still right to cut it: on a shop, a line about
     * what does not happen reads as an apology for the shop existing. §8a asks
     * this footnote to stop a strip of methods reading as "type your card in
     * here", and saying plainly WHEN payment happens does that job without the
     * flinch. Do not restore a sentence that only says no.
     */
    footnote:
      "Pick a method now and pay when we confirm your order — we send a secure payment link, or bank details if you would rather transfer.",
  },

  /**
   * The regulated pharmacy credentials.
   *
   * Every line here is a statement about legal status, so each renders only
   * when the fact behind it is confirmed in site-facts. None of it is
   * decorative — a visitor uses this to check we are who we say we are.
   */
  pharmacy: {
    heading: "Registered pharmacy",
    licenceLabel: "Pharmacy licence",
    authorityLabel: "Issued by",
    pharmacistLabel: "Responsible pharmacist",
    registrationLabel: "Registration number",
    chamberLabel: "Chamber of commerce",
    vatLabel: "VAT number",

    /** Sits beside the EU common logo. */
    registerLinkText: "Check this pharmacy on the national register",
    registerExplainer:
      "Every website legally permitted to sell medicines at a distance is listed on a national register and carries the shared EU logo. Click it to confirm this site is on that register — if a site selling medicines has no logo, or the logo leads nowhere, it is not permitted to sell them to you.",

    /** Shown in the logo's place while the register entry does not exist. */
    logoSlotPending:
      "The EU common logo appears here once the register entry exists. It is deliberately absent rather than mocked up: the logo means nothing except as a link to a government register listing this exact site.",

    /** The banner shown site-wide while SITE_DEMO_CREDENTIALS is on. */
    demoBannerTitle: "Demo credentials — not a registered pharmacy",
    demoBannerBody:
      "The licence, pharmacist and registration details shown on this site are placeholders for design review. Nothing here is registered, and nothing may be sold from it.",
  },

  notFound: {
    title: "This page does not exist",
    lead: "The link may be out of date, or the address may have a typo in it. Nothing is broken — the page simply is not here.",
    backHome: "Go to the homepage",
    browseProducts: "Browse products",
  },

  /**
   * The catalogue's sections, chosen to mirror the therapeutic areas the client
   * actually trades in rather than a generic high-street shop. Cold and flu,
   * allergy, digestive, skin care and vitamins were all removed for that reason:
   * a demo that shows sections the client does not stock proves nothing about
   * the client.
   */
  categories: {
    "pain-relief": "Pain relief",
    "nerve-pain": "Nerve pain",
    "muscle-joint": "Muscle & joint",
    "sleep-calm": "Sleep & calm",
    "erectile-dysfunction": "Erectile dysfunction",
    antibiotics: "Antibiotics",
    parasites: "Parasite treatment",
    "mental-health": "Mental health",
    diabetes: "Diabetes care",
    weight: "Weight management",
    "heart-health": "Heart health",
  },

  home: {
    /**
     * Deliberately about WHO this is and WHY it exists — the catalogue page
     * below describes what is in it. Two pages written to answer the same
     * question compete with each other in search results, and the weaker one
     * usually wins, which is the last thing anyone wants. "Trusted" is also
     * gone: it is a claim about other companies that nobody has verified.
     */
    metaDescription:
      "One catalogue covering the ranges of every medicine company we work with, so you can find what you need without a trip to the pharmacy.",
    eyebrow: "Medicines & health products",
    heroTitle: "Everything you need, in one place",
    heroLead:
      "We bring the ranges of the medicine companies we work with together on one site, so you can find what you need without going to a pharmacy in person.",
    /** Short reassurances under the hero buttons. Nothing here is a promise
        about delivery, price or stock — those need swiss's confirmation. */
    assurances: [
      "Information straight from the manufacturer",
      "Prescription items clearly marked",
      "One catalogue, many companies",
    ],
    browseProducts: "Browse products",
    askQuestion: "Ask a question",
    shopByCategory: "Shop by category",
    /**
     * ⚠️ This heading describes HOW the row is picked, and nothing else.
     *
     * It said "Popular right now", which is a claim about what other people
     * have bought — and this site measures nothing: no order history, no
     * analytics, not even a cookie, which the privacy page relies on being
     * true. §14b already banned that exact phrase for the basket's suggestion
     * rows and even names it as the example to avoid; the homepage was simply
     * never checked against the rule it prompted.
     *
     * The row is one product from each of the first six sections of the
     * catalogue, so the heading says that. When something real ranks them, the
     * wording changes in the same commit as the ranking, not before it.
     */
    oneFromEachRange: "One from each range",
    seeAllProducts: "See all products",
  },

  reviews: {
    heading: "What customers say",
    /** {rating} and {count} are replaced at render time. */
    summary: "{rating} out of 5, based on {count} reviews.",
    ratedLabel: "Rated {rating} out of 5",
  },

  products: {
    title: "Products",
    /**
     * About the CONTENTS of the catalogue — the categories someone can actually
     * browse. The homepage says who we are; this says what is in here. The
     * category list is not keyword padding: each one is a real section on this
     * page with its own anchor, so the description matches what loads.
     */
    metaDescription:
      "The full catalogue by category — pain relief, nerve pain, muscle and joint, sleep, erectile dysfunction, antibiotics, mental health, diabetes, weight management and heart health.",
    eyebrow: "Browse",
    lead: "Medicines and health products from the companies we work with, in one place — so you can find what you need without a trip to the pharmacy.",
    categoriesNav: "Categories",
    viewAllInCategory: "View all →",
    /** {category} and {count} are replaced at render time. Written from what is
        on the page — the section and how much is in it — never padded out with
        keywords (§13a). */
    categoryLead:
      "Every {category} product we carry, with pack size, article number and availability on each listing.",
    categoryMetaDescription:
      "All {count} {category} products in our catalogue, with pack sizes, article numbers and current availability.",
    emptyTitle: "No products listed yet",
    emptyBody: "The catalogue is being prepared and will be online shortly.",
    searchLabel: "Search the catalogue",
    searchPlaceholder: "Product, company or what it is for",
    filterAll: "All categories",
    /*
     * The prescription and availability filters were removed on purpose. A
     * filter that hides sold-out lines hides that the shop stocks them at all,
     * and the "email me when it's back" button only works if the sold-out
     * product is visible. The badges stay; the filters went.
     */
    clearFilters: "Clear filters",
    /** {count} is replaced at render time. */
    resultCount: "{count} products",
    resultOne: "1 product",
    noResultsTitle: "Nothing matched that",
    noResultsBody:
      "Try a shorter word, or clear the filters and browse the categories instead.",
  },

  /** Questions about how the site works. Nothing here is a business policy. */
  faq: {
    title: "Frequently asked questions",
    metaDescription:
      "How the catalogue works, what prescription marking means, and how to send an enquiry.",
    eyebrow: "Help",
    lead: "How the catalogue works, and what to expect when you get in touch.",
    stillStuck: "Not answered here?",
    stillStuckBody: "Send us the question and we will answer it directly.",
    contactUs: "Contact us",
  },

  legal: {
    /** Shown on any legal page whose details are not confirmed yet. */
    incomplete:
      "This page is incomplete. The company details it needs have not been confirmed yet, and it must be finished and checked by a lawyer before this site is made public.",
    lastReviewed: "Last reviewed",
    imprint: {
      title: "Imprint",
      metaDescription:
        "Legal information about the operator of this website.",
      eyebrow: "Legal",
      lead: "Who is responsible for this website.",
      operatorHeading: "Site operator",
      contactHeading: "Contact",
      registrationHeading: "Registration",
      responsibleHeading: "Responsible for content",
      pendingBody:
        "The trading name, legal entity, registered address and company numbers are not confirmed yet. They are deliberately left blank rather than filled in with something plausible.",
    },
    privacy: {
      title: "Privacy",
      metaDescription:
        "What this website stores, what it does not, and where that data lives.",
      eyebrow: "Legal",
      lead: "What this website stores, what it does not, and where it lives.",
      summaryHeading: "The short version",
      summaryBody:
        "This site has no accounts, no analytics, no advertising and no tracking. It sets no cookies. Nothing you do here is sent to us unless you choose to send it — a message from the contact form, an enquiry, or an email address for a back-in-stock alert.",
      storedHeading: "What is stored on your device",
      storedBody:
        "Two small settings are saved in your browser's local storage. They stay on your device, are readable only by this site, and are never transmitted anywhere. Clearing your browser data removes them.",
      storedItems: [
        "Your light or dark preference, so the page does not change appearance every time you open it.",
        "The products you added to your cart, so it survives a reload.",
      ],
      /**
       * The only personal data this site collects. Written to match exactly
       * what `NotifyForm` and `/api/notify` do — if either changes, this
       * changes with it.
       */
      /**
       * Added the same day the contact form was built, and that is the rule
       * rather than a coincidence: §14a says the privacy page changes in the
       * SAME commit as anything that starts collecting data. A page that says
       * "this site collects nothing" and has quietly gone out of date is worse
       * than boilerplate, because it is trusted.
       *
       * Written to match exactly what `ContactForm` and `/api/contact` do. If
       * either changes, this changes with it.
       */
      contactFormHeading: "If you send us a message",
      contactFormBody:
        "The contact form asks for your name, your email address, an optional phone number and your message. We use them to answer you and for nothing else: sending a message does not add you to any mailing list, and there is no tick box here that quietly does. The message is passed to the inbox or helpdesk we answer from and is not stored on this website — there is no database on it. Ask us at any time to delete what you sent.",
      notifyHeading: "If you ask to be told when a product is back",
      notifyBody:
        "A sold-out product offers a box for your email address. We use it to send you one message when that product is back in stock, and for nothing else. A second, separate tick box asks whether we may also email you about new products; it is never ticked for you, and leaving it alone changes nothing about the alert you asked for. Every email we send carries an unsubscribe link, and you can ask us to delete your address at any time. We do not sell or share it.",
      thirdPartyHeading: "Other companies",
      thirdPartyBody:
        "The page fonts are served with the site itself rather than fetched from another company, so loading a page contacts no one but this site. A message sent from the contact form goes to the inbox or helpdesk we answer from, and that provider handles it under their terms as well as ours. If you choose instead to send an enquiry from your cart, it opens your own email app or WhatsApp — at that point their terms apply to the message you send, not ours.",
      hostingHeading: "Hosting",
      hostingBody:
        "The site is hosted on Vercel, which records ordinary server request logs, including IP addresses, in order to serve pages and resist abuse.",
      rightsHeading: "Your rights",
      rightsBody:
        "Under the GDPR you may ask what personal data is held about you, ask for it to be corrected or deleted, and complain to your data protection authority. The only data this site collects is what you send us yourself: a message from the contact form, an enquiry, or an email address for a stock alert.",
    },
    terms: {
      title: "Terms",
      metaDescription:
        "The terms that apply to using this website and sending an enquiry.",
      eyebrow: "Legal",
      lead: "What using this site does and does not commit either of us to.",
      enquiryHeading: "No payment is taken here",
      enquiryBody:
        "This site takes no payment. Sending your cart is a request to order; it reserves nothing, charges nothing and forms no contract on its own. An order exists only once we have confirmed availability, price and delivery with you directly.",
      productHeading: "Product information",
      productBody:
        "Product details are supplied by the manufacturer and reproduced as published. They are not medical advice and are no substitute for a pharmacist or a doctor. Always read the packaging and the leaflet supplied with a product.",
      prescriptionHeading: "Prescription items",
      prescriptionBody:
        "Items marked as requiring a prescription can only be supplied against a valid one. Marking is taken from the manufacturer's classification.",
      availabilityHeading: "Availability and pricing",
      availabilityBody:
        "The catalogue may be incomplete or out of date, and a listing is not an offer to sell. Prices shown include no delivery cost.",
      liabilityHeading: "Liability",
      liabilityBody:
        "We take care that the site is accurate, but we do not warrant that it is free of errors or always available. Nothing here limits liability that cannot be limited by law.",
    },
  },

  about: {
    title: "About",
    metaDescription:
      "How we bring the ranges of many medicine companies together in one place for customers.",
    eyebrow: "About",
    lead: "We bring the ranges of many medicine companies together in one place, so customers can find what they need without a trip to the pharmacy.",
    howItWorks: "How it works",
    whatWeCarry: "What we carry",
    /** {count} is replaced at render time. */
    whatWeCarryLead:
      "The catalogue covers {count} categories, from everyday essentials to items that need a prescription.",
    companyDetails: "Company details",
    propositions: [
      {
        title: "One place to look",
        body: "Instead of checking several suppliers, customers see the ranges of every company we work with in a single catalogue, organised by what they are actually looking for.",
      },
      {
        title: "Information from the source",
        body: "Product details come from the companies that make them — strength, pack size and description as the manufacturer publishes them, not rewritten.",
      },
      {
        title: "Clear about prescriptions",
        body: "Items that need a prescription are marked as such on the listing itself, so nobody gets to the end of an order before finding out.",
      },
      {
        title: "Built for the companies too",
        body: "For a manufacturer, listing with us means reaching customers who are already looking, without building and running a storefront of their own.",
      },
    ],
    registrationLabels: {
      companyRegistrationNumber: "Company registration no.",
      gstNumber: "VAT no.",
      foundedYear: "Trading since",
    },
  },

  contact: {
    title: "Contact",
    metaDescription:
      "Questions about a product or an order? Here is how to reach our team.",
    eyebrow: "Contact",
    /* "or working with us" went with the supplier line above: this page is for
       customers, and the lead should not promise something the help list and
       the form's subjects no longer offer. */
    lead: "Questions about a product or an order — write to us and we will come back to you.",
    howToReach: "How to reach us",
    detailsPending: "Contact details are being finalised.",
    whatWeHelpWith: "What we can help with",
    /**
     * Three, not four. "Listing your products with us" was here and swiss cut
     * it: this site sells to customers, and an invitation to suppliers on the
     * customer contact page answers a question no visitor to it is asking.
     *
     * Whatever is in this list, the form's subject dropdown offers the same
     * three choices — a page that says it can help with something the form
     * cannot even name is the sort of small inconsistency §14 exists to stop.
     */
    helpPoints: [
      "Finding a product in the catalogue",
      "Questions about a company's range",
      "Anything about an existing enquiry",
    ],
    labels: {
      email: "Email",
      phone: "Phone",
      address: "Address",
    },
    whatsapp: "Message us on WhatsApp",
    signal: "Message us on Signal",

    /**
     * The contact form.
     *
     * ⚠️ Every string here is bound by §14a. In particular `doneHeading` and
     * `doneBody` are only ever shown after the endpoint has confirmed the
     * message reached its destination — never on a hopeful submit — and
     * `notConfigured` is what stands in its place when no destination is set,
     * shown ABOVE AN EMPTY FORM rather than after somebody has typed.
     *
     * `replyTime` deliberately does not exist. "We reply within 24 hours" is
     * the obvious line to write here and it is a promise about an office whose
     * hours nobody has told us (§2, §14).
     */
    form: {
      heading: "Send us a message",
      lead: "Tell us what you need and we will come back to you by email.",
      nameLabel: "Your name",
      emailLabel: "Email address",
      phoneLabel: "Phone number",
      phoneOptional: "Optional",
      subjectLabel: "What is it about?",
      subjects: {
        product: "A product in the catalogue",
        order: "An enquiry or order I have sent",
        other: "Something else",
      },
      messageLabel: "Your message",
      messagePlaceholder:
        "Tell us which product or order this is about, and what you need.",
      submit: "Send message",
      submitting: "Sending…",
      privacyNote:
        "We use what you send here to answer you, and for nothing else — you are not added to any mailing list. More in our ",
      privacyLink: "privacy notice",
      doneHeading: "Message sent",
      doneBody:
        "Thank you — it has reached us and we will reply to the email address you gave.",
      errorName: "Please tell us your name.",
      errorEmail: "That email address does not look right, so we could not reply to it.",
      errorMessage: "Please write a little more, so we know what you need.",
      /**
       * ⚠️ Both of these send somebody somewhere else, so they may only name a
       * route that is actually open.
       *
       * They used to say "the email address above" and "the details above".
       * Neither was true: the details sit BESIDE the form on a wide screen and
       * BELOW it on a phone, never above — and while `siteFacts.contact` is
       * still TODO that section reads "contact details are being finalised".
       * So a visitor whose message failed was pointed at a heading that told
       * them nothing. A form that breaks and then misdirects is worse than one
       * that breaks.
       *
       * The WhatsApp and Signal buttons are the one route that is open in
       * every state: they are fixed to the corner of every page and their
       * numbers are set (§2 — reserved demo numbers). Keep it that way. If
       * these lines are ever pointed back at the written details, they must
       * become conditional on those details existing.
       */
      errorSending:
        "The message could not be sent just now. Please try again, or reach us on WhatsApp or Signal using the buttons in the corner of this page.",
      notConfigured:
        "The message form is not connected yet, so nothing typed into it would reach us. Please use the WhatsApp or Signal button in the corner of this page in the meantime.",
    },
  },

  /** A single product's page. */
  product: {
    breadcrumb: "Breadcrumb",
    detailsHeading: "Product details",
    aboutHeading: "About this product",
    labels: {
      company: "Manufacturer",
      strength: "Strength and form",
      packSize: "Pack size",
      sku: "Article number",
      availability: "Availability",
      category: "Category",
      prescription: "Prescription",
    },
    prescriptionYes: "Required",
    prescriptionNo: "Not required",
    /** Shown on prescription items. States the rule; makes no medical claim. */
    prescriptionNotice:
      "This item needs a valid prescription. We will ask for it before an order is completed.",
    sourceNotice:
      "Product information is supplied by the manufacturer and reproduced as published.",
    addToCart: "Add to cart",
    buyNow: "Buy now",
    inCart: "In your cart",
    removeFromCart: "Remove from cart",
    askAbout: "Ask about this product",
    relatedHeading: "Others in this range",

    /**
     * The back-in-stock form.
     *
     * Nothing here promises when an email arrives, because nobody has set that
     * policy (§14). It says what we will do — email you when it is back — and
     * stops there.
     */
    notify: {
      /** Not "Out of stock" — the badge directly above already says that. */
      heading: "Tell me when it's back",
      body: "Leave your email and we will let you know the moment this is back in stock.",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      /** The lawful basis for holding the address at all. Never pre-ticked. */
      consent: "Email me when this product is back in stock.",
      /** A separate permission. Also never pre-ticked. */
      marketing: "Also email me about new products and offers. Optional.",
      submit: "Notify me",
      submitting: "Sending…",
      /** Split so the link is a real element rather than spliced into a string. */
      privacyNote:
        "We use your address for this alert and nothing else unless you tick the second box. Every email carries an unsubscribe link. More in our ",
      privacyLink: "privacy page",

      /** After a successful signup. States what happened, and no more. */
      doneHeading: "You're on the list",
      doneBody:
        "We will email you when this product is back in stock. Unsubscribe from any email we send.",

      /** Failures, each saying what actually went wrong. */
      errorEmail: "That does not look like an email address. Please check it.",
      errorConsent: "Please tick the first box so we may email you.",
      errorSending:
        "That did not go through. Please try again, or contact us directly.",

      /**
       * Shown ABOVE the form while no email destination is configured — before
       * anyone types, not after they submit. A form that accepts an address it
       * cannot store is worse than one that admits it is not connected yet.
       */
      notConfigured:
        "This alert is not connected to our email system yet, so nothing can be saved. Please contact us and we will let you know when this product is back.",
      notConfiguredCta: "Contact us instead",

      /** The link on a sold-out card in the grid. */
      cardCta: "Email me when it's back",
    },
    /** Headings for the written copy in `_data/product-content.ts`. Each
        section only appears when that product has copy for it. */
    useCasesHeading: "What people use it for",
    howToUseHeading: "How to take it",
    faqHeading: "Common questions",
    /** {name} is replaced at render time. */
    metaDescription:
      "{name} from {company} — {strength}, {packSize}. See details and add it to an enquiry.",
  },

  /** The enquiry list and the page that sends it. */
  cart: {
    title: "Your cart",
    metaDescription:
      "Review the products you have added and send them to us as one enquiry.",
    eyebrow: "Cart",
    lead: "Everything you have added, in one place. Send it over and we will come back to you with availability and next steps.",
    /** {count} is replaced at render time. */
    headerLabel: "Cart, {count} items",
    headerLabelEmpty: "Cart, empty",
    headerLabelOne: "Cart, 1 item",

    /**
     * The two header controls, written out.
     *
     * These are the VISIBLE words. The three labels above are the accessible
     * names, which carry the count as well — "Shopping cart" on screen beside
     * the badge, "Cart, 3 items" announced, because a screen reader gets no
     * benefit from the badge and a sighted visitor gets none from hearing the
     * number twice.
     *
     * They are words rather than bare icons for the reason `CartButton`
     * records: a control whose only label is an `aria-label` is unlabelled to
     * everyone who can see it. A basket glyph is nearly universal and survives
     * alone on a phone; "Checkout" is a step in a process and does not.
     */
    headerCart: "Shopping cart",
    headerCheckout: "Checkout",
    emptyTitle: "Your cart is empty",
    emptyBody:
      "Add products from the catalogue and they will collect here, so you can send us several at once instead of one at a time.",
    browseProducts: "Browse products",
    itemsHeading: "Items",
    remove: "Remove",
    clearAll: "Clear the list",
    sendHeading: "Checkout",
    /**
     * Said at the checkout, because that is where every other site stops you
     * and demands an account. It is a real difference worth stating plainly and
     * it is checkable: there is no sign-in anywhere in this codebase.
     */
    noAccountNeeded:
      "No account, no sign-up, no password. Send your cart and we reply — you never have to register to order.",
    /**
     * ⚠️ Faces forwards. It opened "No payment is taken on this site", and §8a
     * settled that argument once already: swiss cut the same sentence from the
     * payment strip with the right question — then what is the shop for? A line
     * that only says what does not happen is the one thing on a storefront
     * nobody needs to read, and it was stale as well as negative, describing an
     * email-and-WhatsApp basket from before checkout existed.
     *
     * It now says how ordering works, which discharges the same duty in the
     * useful direction. Do not restore a sentence that only says no.
     */
    sendLead:
      "Check out in three short steps, or send the cart straight to us on WhatsApp — it opens with everything written out and you press send. Either way we confirm availability first, then send a payment link or bank details.",
    sendByEmail: "Send cart by email",
    sendByWhatsApp: "Send cart on WhatsApp",
    subject: "Product enquiry",
    messageIntro: "Hello, I would like to order the following products:",
    /** Shown while no contact route is configured. */
    noChannel:
      "No contact address is set yet, so there is nothing to send to. Add an email address or WhatsApp number and this section starts working.",
    /** Honest label: this is a demo list, not an order. */
    notAnOrder:
      "Sending your cart is a request, not a completed order. Nothing is reserved, charged or dispatched until we confirm it with you.",

    /** Quantity stepper. Each control says which product it belongs to. */
    increase: "Increase quantity of {name}",
    decrease: "Decrease quantity of {name}",
    quantityLabel: "Quantity of {name}",

    /** The money column. Every label is a fact the arithmetic can back up. */
    summaryHeading: "Order summary",
    subtotal: "Subtotal",
    multibuyDiscount: "Buy 4, get 1 free",
    delivery: "Delivery",
    deliveryFree: "Free",
    deliveryCalculated: "Calculated at confirmation",
    total: "Total",
    /** {amount} is replaced at render time. */
    freeDeliveryProgress: "Add {amount} more for free delivery.",
    freeDeliveryReached: "Your order qualifies for free delivery.",
    freeUnits: "{count} free",
    goToCheckout: "Checkout",
    keepShopping: "Keep shopping",

    /**
     * The suggestions under the basket.
     *
     * ⚠️ Both headings describe HOW the row was picked, and nothing else.
     *
     * The obvious wording — "Often bought with these", "Customers also bought",
     * "Popular right now" — is a claim about what other people have done, and
     * nothing on this site measures that. There is no order history, no
     * analytics, not even a cookie (§14 leans on that being true). A row headed
     * "often bought together" over four products chosen by matching a category
     * string is an invented fact in the §2 sense, and it is the exact kind that
     * survives to launch because it reads as ordinary shop furniture.
     *
     * These two say what the code actually does. When real order data exists,
     * the heading may change at the same commit as the ranking and not before.
     */
    recommendedHeading: "More in these categories",
    recommendedEmptyHeading: "Start with these",
  },

  /**
   * Checkout.
   *
   * ⚠️ Nothing here may claim that money has moved. This site has no payment
   * integration: the customer chooses how they would like to pay, and payment
   * is arranged when we confirm the order. Every string below is written to
   * that, and the terms page says the same thing.
   */
  checkout: {
    title: "Checkout",
    metaDescription:
      "Complete your order — your details, delivery and how you would like to pay. No account needed.",
    eyebrow: "Checkout",
    lead: "Three short steps, no account and no password. You choose how to pay and we send the payment link with your confirmation.",

    noAccount: "No account needed",
    noAccountBody:
      "You are checking out as a guest. We ask only for what is needed to deliver the order and confirm it with you.",

    steps: {
      details: "Your details",
      payment: "Payment",
      review: "Review",
    },

    detailsHeading: "Where the order goes",
    nameLabel: "Full name",
    emailLabel: "Email address",
    phoneLabel: "Phone number",
    addressLabel: "Street and number",
    postcodeLabel: "Postcode",
    cityLabel: "City",
    countryLabel: "Country",
    notesLabel: "Anything we should know? Optional.",

    paymentHeading: "How would you like to pay?",
    paymentLead:
      "Choose a method and we will send a secure payment link with your order confirmation — or bank details, if you would rather transfer.",

    reviewHeading: "Check your order",
    reviewDetails: "Your details",
    reviewPayment: "Payment method",
    edit: "Edit",

    back: "Back",
    continue: "Continue",
    placeOrder: "Place order",
    placing: "Sending…",

    /** Required-field messages, each naming the field it is about. */
    errorRequired: "Please fill in {field}.",
    errorEmail: "That does not look like an email address.",
    errorPayment: "Please choose how you would like to pay.",
    errorSending:
      "That did not go through. Please try again, or send your cart by email instead.",

    doneHeading: "Order received",
    doneBody:
      "Thank you. We will confirm availability, the final total including delivery, and send a secure payment link. Nothing has been charged.",
    doneReference: "Keep this page open, or take a screenshot of your order.",
    doneBrowse: "Back to the catalogue",

    /**
     * Shown when no destination is configured, exactly like the stock alert.
     * A checkout that accepts an order it cannot send is worse than one that
     * says it is not connected yet.
     */
    notConfigured:
      "Ordering is not connected to our system yet, so this order cannot be submitted. Please send your cart by email or WhatsApp instead.",
  },

  blog: {
    title: "Blog",
    /** No claim about sources or citations until posts exist that have them. */
    metaDescription:
      "Practical notes on the catalogue, what the markings on a listing mean, and how ordering works here.",
    eyebrow: "Blog",
    /** Two lines in the hero. Split so the break is a decision, not an accident
        of how wide somebody's screen happens to be. */
    heroTitleA: "Health insights",
    heroTitleB: "that help you choose better",
    lead: "Practical notes and plain explanations, so you can make confident, everyday choices.",
    emptyTitle: "Nothing published yet",
    emptyBody:
      "Articles on choosing products, understanding what is on a pack, and getting the most from the catalogue are on the way.",
    reviewedBy: "Reviewed by",

    latestHeading: "Latest articles",
    viewAll: "View all articles",
    loadMore: "Load more articles",
    allLoaded: "That is everything published so far.",
    /** {count} is replaced at render time. */
    readingTime: "{count} min read",

    categoriesHeading: "Categories",
    viewAllCategories: "View all categories",

    /** The seal drawn in the hero art. Three short lines, no claim in them. */
    sealLineA: "Plain",
    sealLineB: "information",
    sealLineC: "Better choices",

    /** The post page. */
    backToBlog: "All articles",
    relatedHeading: "More in this section",
    /** Sits under a placeholder article. Removes itself with the placeholders. */
    placeholderNotice:
      "This article is part of the demonstration content. It describes how this website works and is replaced when the real articles are published.",
  },

  /**
   * Blog sections.
   *
   * Separate from the product categories on purpose: what an article is about
   * and what shelf a product sits on are different questions, and merging them
   * would force every article into a therapeutic area it may not have.
   */
  postCategories: {
    supplements: "Supplements",
    "product-guide": "Product guide",
    wellness: "Wellness",
    health: "Health",
    fitness: "Fitness",
    tips: "Tips & advice",
  },

  /**
   * The newsletter box in the blog sidebar.
   *
   * This is marketing consent and nothing else, so it is worded as marketing
   * consent — no bundling it with anything the visitor did not ask for, and the
   * unsubscribe is promised on the box rather than buried.
   */
  newsletter: {
    heading: "Stay informed",
    body: "Get new articles, product updates and offers by email.",
    emailLabel: "Email address",
    emailPlaceholder: "Enter your email",
    submit: "Subscribe",
    submitting: "Sending…",
    privacyNote: "We respect your privacy. Unsubscribe at any time.",
    doneHeading: "You're subscribed",
    doneBody: "Thank you. Every email we send carries an unsubscribe link.",
    errorEmail: "That does not look like an email address. Please check it.",
    errorSending: "That did not go through. Please try again.",
    notConfigured:
      "The mailing list is not connected yet, so nothing can be saved here.",
  },
};

/**
 * No `as const` above on purpose. It would make every value a literal type, so
 * a second market's copy file could only "match" this shape by repeating these
 * exact strings — which is the opposite of what a copy file is for.
 */
export type Dictionary = typeof en;
