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
    contact: "Contact",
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
    addToEnquiry: "Add to enquiry",
    inEnquiry: "In your enquiry",
    removeFromEnquiry: "Remove from enquiry",
    askAbout: "Ask about this product",
    relatedHeading: "Others in this range",
    /** {name} is replaced at render time. */
    metaDescription:
      "{name} from {company} — {strength}, {packSize}. See details and add it to an enquiry.",
  },

  /** The enquiry list and the page that sends it. */
  enquiry: {
    title: "Your enquiry",
    metaDescription:
      "Review the products you have added and send them to us as one enquiry.",
    eyebrow: "Enquiry",
    lead: "Everything you have added, in one list. Send it as a single message and we will come back to you.",
    /** {count} is replaced at render time. */
    headerLabel: "Enquiry, {count} items",
    headerLabelOne: "Enquiry, 1 item",
    emptyTitle: "Your enquiry is empty",
    emptyBody:
      "Add products from the catalogue and they will collect here, so you can ask about several at once instead of one at a time.",
    browseProducts: "Browse products",
    itemsHeading: "Items",
    remove: "Remove",
    clearAll: "Clear the list",
    sendHeading: "Send it",
    sendLead:
      "This opens your own email or WhatsApp with the list already written out. Nothing is sent until you press send there.",
    sendByEmail: "Send by email",
    sendByWhatsApp: "Send on WhatsApp",
    subject: "Product enquiry",
    messageIntro: "Hello, I would like to ask about the following products:",
    /** Shown while no contact route is configured. */
    noChannel:
      "No contact address is set yet, so there is nothing to send to. Add an email address or WhatsApp number and this section starts working.",
    /** Honest label: this is a demo list, not an order. */
    notAnOrder:
      "This is an enquiry, not an order. Nothing is reserved, charged or dispatched.",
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
