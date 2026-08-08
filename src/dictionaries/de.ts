import type { Dictionary } from "./en";

/**
 * German copy.
 *
 * Written as German, not translated word by word — the English is a brief, not
 * a template. Where a literal rendering would sound wrong or shift the meaning,
 * the German says the same thing the way a German customer would expect to read
 * it. Formal "Sie" throughout, which is what a health retailer uses.
 */
export const de: Dictionary = {
  nav: {
    home: "Startseite",
    products: "Produkte",
    about: "Über uns",
    blog: "Ratgeber",
    contact: "Kontakt",
  },

  common: {
    skipToContent: "Zum Inhalt springen",
    mainNav: "Hauptnavigation",
    footerNav: "Fußzeile",
    allRightsReserved: "Alle Rechte vorbehalten.",
    prescriptionRequired: "Verschreibungspflichtig",
    product: "Produkt",
    products: "Produkte",
    switchLanguage: "Switch to English",
    themeToDark: "Zur dunklen Ansicht wechseln",
    themeToLight: "Zur hellen Ansicht wechseln",
    manufacturerInfo:
      "Hier erscheinen die Produktinformationen des Herstellers.",
    neededToFill: "Das fehlt noch für diese Seite",
  },

  notFound: {
    title: "Diese Seite gibt es nicht",
    lead: "Möglicherweise ist der Link veraltet oder die Adresse enthält einen Tippfehler. Es ist nichts kaputt – die Seite ist schlicht nicht vorhanden.",
    backHome: "Zur Startseite",
    browseProducts: "Produkte ansehen",
  },

  categories: {
    "pain-relief": "Schmerzmittel",
    "cold-flu": "Erkältung & Grippe",
    allergy: "Allergie",
    digestive: "Magen & Darm",
    vitamins: "Vitamine",
    "skin-care": "Hautpflege",
    "heart-health": "Herz & Kreislauf",
    respiratory: "Atemwege",
    diabetes: "Diabetes",
  },

  home: {
    metaDescription:
      "Arzneimittel und Gesundheitsprodukte etablierter Hersteller – gebündelt an einem Ort, damit Sie finden, was Sie brauchen, ohne in die Apotheke zu gehen.",
    eyebrow: "Arzneimittel & Gesundheitsprodukte",
    heroTitle: "Alles, was Sie brauchen – an einem Ort",
    heroLead:
      "Wir bündeln die Sortimente der Arzneimittelhersteller, mit denen wir zusammenarbeiten, auf einer Website. So finden Sie, was Sie brauchen, ohne selbst in die Apotheke zu gehen.",
    assurances: [
      "Angaben direkt vom Hersteller",
      "Rezeptpflicht klar gekennzeichnet",
      "Ein Sortiment, viele Hersteller",
    ],
    browseProducts: "Produkte ansehen",
    askQuestion: "Frage stellen",
    shopByCategory: "Nach Kategorie",
    popularNow: "Zurzeit beliebt",
    seeAllProducts: "Alle Produkte ansehen",
  },

  reviews: {
    heading: "Das sagen unsere Kundinnen und Kunden",
    summary: "{rating} von 5, basierend auf {count} Bewertungen.",
    ratedLabel: "Bewertet mit {rating} von 5",
  },

  products: {
    title: "Produkte",
    metaDescription:
      "Arzneimittel und Gesundheitsprodukte etablierter Hersteller – Schmerzmittel, Erkältung, Allergie, Vitamine und mehr, alles an einem Ort.",
    eyebrow: "Sortiment",
    lead: "Arzneimittel und Gesundheitsprodukte der Hersteller, mit denen wir zusammenarbeiten – gebündelt an einem Ort, damit Sie sich den Weg zur Apotheke sparen.",
    categoriesNav: "Kategorien",
    emptyTitle: "Noch keine Produkte gelistet",
    emptyBody:
      "Das Sortiment wird gerade vorbereitet und steht in Kürze online.",
  },

  about: {
    title: "Über uns",
    metaDescription:
      "Wie wir die Sortimente vieler Arzneimittelhersteller an einem Ort für Kundinnen und Kunden zusammenführen.",
    eyebrow: "Über uns",
    lead: "Wir führen die Sortimente vieler Arzneimittelhersteller an einem Ort zusammen, damit Kundinnen und Kunden finden, was sie brauchen, ohne in die Apotheke zu gehen.",
    howItWorks: "So funktioniert es",
    whatWeCarry: "Unser Sortiment",
    whatWeCarryLead:
      "Das Sortiment umfasst {count} Kategorien – von Produkten für den täglichen Bedarf bis hin zu verschreibungspflichtigen Artikeln.",
    companyDetails: "Unternehmensangaben",
    propositions: [
      {
        title: "Alles auf einen Blick",
        body: "Statt mehrere Anbieter zu vergleichen, sehen Sie die Sortimente aller Hersteller, mit denen wir arbeiten, in einem einzigen Katalog – geordnet danach, wonach Sie tatsächlich suchen.",
      },
      {
        title: "Angaben direkt vom Hersteller",
        body: "Die Produktangaben stammen von den Herstellern selbst: Stärke, Packungsgröße und Beschreibung genau so, wie sie veröffentlicht werden – und nicht umformuliert.",
      },
      {
        title: "Klar bei Rezeptpflicht",
        body: "Verschreibungspflichtige Artikel sind direkt in der Produktübersicht gekennzeichnet. So erfährt es niemand erst am Ende der Bestellung.",
      },
      {
        title: "Auch für Hersteller gedacht",
        body: "Für einen Hersteller bedeutet eine Listung bei uns, Kundinnen und Kunden zu erreichen, die ohnehin schon suchen – ohne einen eigenen Shop aufzubauen und zu betreiben.",
      },
    ],
    registrationLabels: {
      companyRegistrationNumber: "Handelsregisternummer",
      gstNumber: "USt-IdNr.",
      foundedYear: "Tätig seit",
    },
  },

  contact: {
    title: "Kontakt",
    metaDescription:
      "Fragen zu einem Produkt oder einer Bestellung? So erreichen Sie unser Team.",
    eyebrow: "Kontakt",
    lead: "Ob Fragen zu einem Produkt, zu einer Bestellung oder zur Zusammenarbeit – wir helfen Ihnen gerne weiter.",
    howToReach: "So erreichen Sie uns",
    detailsPending: "Die Kontaktdaten werden gerade finalisiert.",
    whatWeHelpWith: "Womit wir Ihnen helfen können",
    helpPoints: [
      "Ein Produkt im Sortiment finden",
      "Fragen zum Sortiment eines Herstellers",
      "Ihre Produkte bei uns listen",
      "Alles rund um eine bestehende Anfrage",
    ],
    labels: {
      email: "E-Mail",
      phone: "Telefon",
      address: "Adresse",
    },
    whatsapp: "Schreiben Sie uns auf WhatsApp",
    signal: "Schreiben Sie uns auf Signal",
  },

  blog: {
    title: "Ratgeber",
    metaDescription:
      "Hinweise zu Gesundheit und Produkten, die Ihnen die Auswahl erleichtern – mit Angabe der Quellen.",
    eyebrow: "Ratgeber",
    lead: "Hinweise zu Gesundheit und Produkten, die Ihnen die Auswahl erleichtern.",
    emptyTitle: "Noch nichts veröffentlicht",
    emptyBody:
      "Beiträge zur Produktauswahl, zum Verständnis der Packungsangaben und zur Nutzung des Sortiments sind in Arbeit.",
    reviewedBy: "Geprüft von",
  },
};
