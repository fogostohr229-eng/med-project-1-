/**
 * English copy. This file is the shape every other language must match —
 * `de.ts` is typed against it, so a missing translation is a build error rather
 * than an English string appearing on a German page.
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
    switchLanguage: "Auf Deutsch wechseln",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    manufacturerInfo:
      "Product information supplied by the manufacturer appears here.",
    neededToFill: "Needed to fill this page",
  },

  notFound: {
    title: "This page does not exist",
    lead: "The link may be out of date, or the address may have a typo in it. Nothing is broken — the page simply is not here.",
    backHome: "Go to the homepage",
    browseProducts: "Browse products",
  },

  categories: {
    "pain-relief": "Pain relief",
    "cold-flu": "Cold & flu",
    allergy: "Allergy",
    digestive: "Digestive",
    vitamins: "Vitamins",
    "skin-care": "Skin care",
    "heart-health": "Heart health",
    respiratory: "Respiratory",
    diabetes: "Diabetes care",
  },

  home: {
    metaDescription:
      "Medicines and health products from trusted companies, brought together in one place so you can find what you need without a trip to the pharmacy.",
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
    popularNow: "Popular right now",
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
    metaDescription:
      "Browse medicines and health products from trusted companies — pain relief, cold and flu, allergy, vitamins and more, all in one place.",
    eyebrow: "Browse",
    lead: "Medicines and health products from the companies we work with, in one place — so you can find what you need without a trip to the pharmacy.",
    categoriesNav: "Categories",
    emptyTitle: "No products listed yet",
    emptyBody: "The catalogue is being prepared and will be online shortly.",
    searchLabel: "Search the catalogue",
    searchPlaceholder: "Product, company or what it is for",
    filterAll: "All categories",
    scriptAll: "Any",
    scriptNo: "No prescription",
    scriptYes: "Prescription only",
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
        "This site has no accounts, no analytics, no advertising and no tracking. It sets no cookies. Nothing you do here is sent to us unless you choose to send it.",
      storedHeading: "What is stored on your device",
      storedBody:
        "Three small settings are saved in your browser's local storage. They stay on your device, are readable only by this site, and are never transmitted anywhere. Clearing your browser data removes them.",
      storedItems: [
        "Your light or dark preference, so the page does not change appearance every time you open it.",
        "Whether you dismissed the German language prompt, so it stops asking.",
        "The products you added to your cart, so it survives a reload.",
      ],
      thirdPartyHeading: "Other companies",
      thirdPartyBody:
        "The page fonts are served with the site itself rather than fetched from another company, so loading a page contacts no one but this site. If you choose to send an enquiry, it opens your own email app or WhatsApp — at that point their terms apply to the message you send, not ours.",
      hostingHeading: "Hosting",
      hostingBody:
        "The site is hosted on Vercel, which records ordinary server request logs, including IP addresses, in order to serve pages and resist abuse.",
      rightsHeading: "Your rights",
      rightsBody:
        "Under the GDPR you may ask what personal data is held about you, ask for it to be corrected or deleted, and complain to your data protection authority. Since this site collects nothing, a request would only concern anything you have sent us directly.",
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
    lead: "Questions about a product, an order or working with us — we are happy to help.",
    howToReach: "How to reach us",
    detailsPending: "Contact details are being finalised.",
    whatWeHelpWith: "What we can help with",
    helpPoints: [
      "Finding a product in the catalogue",
      "Questions about a company's range",
      "Listing your products with us",
      "Anything about an existing enquiry",
    ],
    labels: {
      email: "Email",
      phone: "Phone",
      address: "Address",
    },
    whatsapp: "Message us on WhatsApp",
    signal: "Message us on Signal",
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
    emptyTitle: "Your cart is empty",
    emptyBody:
      "Add products from the catalogue and they will collect here, so you can send us several at once instead of one at a time.",
    browseProducts: "Browse products",
    itemsHeading: "Items",
    remove: "Remove",
    clearAll: "Clear the list",
    sendHeading: "Checkout",
    sendLead:
      "No payment is taken on this site. Pressing a button below opens your own email or WhatsApp with the cart already written out, and nothing is sent until you press send there.",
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
  },

  blog: {
    title: "Blog",
    metaDescription:
      "Health and product notes to help you choose what you need, with sources cited.",
    eyebrow: "Blog",
    lead: "Health and product notes, written to help you choose what you need.",
    emptyTitle: "Nothing published yet",
    emptyBody:
      "Articles on choosing products, understanding what is on a pack, and getting the most from the catalogue are on the way.",
    reviewedBy: "Reviewed by",
  },
};

/**
 * No `as const` above on purpose: it would make every value a literal type, and
 * the German file could then only "match" by repeating the English strings.
 */
export type Dictionary = typeof en;
