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
    faq: "Fragen",
    contact: "Kontakt",
    imprint: "Impressum",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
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
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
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
    searchLabel: "Sortiment durchsuchen",
    searchPlaceholder: "Produkt, Hersteller oder Anwendungsgebiet",
    filterAll: "Alle Kategorien",
    scriptAll: "Alle",
    scriptNo: "Ohne Rezept",
    scriptYes: "Nur rezeptpflichtig",
    clearFilters: "Filter zurücksetzen",
    resultCount: "{count} Produkte",
    resultOne: "1 Produkt",
    noResultsTitle: "Dazu wurde nichts gefunden",
    noResultsBody:
      "Versuchen Sie ein kürzeres Wort oder setzen Sie die Filter zurück und stöbern Sie in den Kategorien.",
  },

  faq: {
    title: "Häufige Fragen",
    metaDescription:
      "Wie das Sortiment funktioniert, was die Rezeptpflicht-Kennzeichnung bedeutet und wie Sie eine Anfrage senden.",
    eyebrow: "Hilfe",
    lead: "Wie das Sortiment funktioniert und was Sie erwartet, wenn Sie uns schreiben.",
    stillStuck: "Hier nicht beantwortet?",
    stillStuckBody:
      "Schicken Sie uns Ihre Frage – wir beantworten sie Ihnen direkt.",
    contactUs: "Kontakt aufnehmen",
  },

  legal: {
    incomplete:
      "Diese Seite ist unvollständig. Die erforderlichen Unternehmensangaben sind noch nicht bestätigt. Sie muss vervollständigt und juristisch geprüft werden, bevor diese Website öffentlich zugänglich gemacht wird.",
    lastReviewed: "Zuletzt geprüft",
    imprint: {
      title: "Impressum",
      metaDescription:
        "Rechtliche Angaben zum Betreiber dieser Website.",
      eyebrow: "Rechtliches",
      lead: "Wer für diese Website verantwortlich ist.",
      operatorHeading: "Betreiber",
      contactHeading: "Kontakt",
      registrationHeading: "Registereintrag",
      responsibleHeading: "Inhaltlich verantwortlich",
      pendingBody:
        "Firmenname, Rechtsform, Anschrift und Registernummern sind noch nicht bestätigt. Sie bleiben bewusst leer, statt mit plausibel klingenden Angaben gefüllt zu werden.",
    },
    privacy: {
      title: "Datenschutz",
      metaDescription:
        "Was diese Website speichert, was nicht, und wo diese Daten liegen.",
      eyebrow: "Rechtliches",
      lead: "Was diese Website speichert, was nicht, und wo es liegt.",
      summaryHeading: "Kurz gesagt",
      summaryBody:
        "Diese Website hat keine Benutzerkonten, keine Analyse-Werkzeuge, keine Werbung und kein Tracking. Sie setzt keine Cookies. Nichts von dem, was Sie hier tun, wird an uns übermittelt, solange Sie es nicht selbst senden.",
      storedHeading: "Was auf Ihrem Gerät gespeichert wird",
      storedBody:
        "Drei kleine Einstellungen werden im lokalen Speicher Ihres Browsers abgelegt. Sie bleiben auf Ihrem Gerät, sind nur für diese Website lesbar und werden nirgendwohin übertragen. Wenn Sie Ihre Browserdaten löschen, sind sie weg.",
      storedItems: [
        "Ihre Einstellung für helle oder dunkle Ansicht, damit die Seite nicht bei jedem Besuch anders aussieht.",
        "Ob Sie den Hinweis auf die deutsche Fassung weggeklickt haben, damit er nicht erneut erscheint.",
        "Die Produkte in Ihrem Warenkorb, damit er einen Neuladen übersteht.",
      ],
      thirdPartyHeading: "Andere Unternehmen",
      thirdPartyBody:
        "Die Schriftarten werden mit der Website selbst ausgeliefert und nicht von einem anderen Unternehmen nachgeladen. Beim Aufruf einer Seite wird also niemand außer dieser Website kontaktiert. Wenn Sie eine Anfrage senden, öffnet sich Ihr eigenes E-Mail-Programm oder WhatsApp – ab diesem Punkt gelten für Ihre Nachricht deren Bedingungen, nicht unsere.",
      hostingHeading: "Hosting",
      hostingBody:
        "Die Website wird bei Vercel gehostet. Dabei fallen übliche Server-Protokolle einschließlich IP-Adressen an, die dem Ausliefern der Seiten und der Abwehr von Missbrauch dienen.",
      rightsHeading: "Ihre Rechte",
      rightsBody:
        "Nach der DSGVO können Sie Auskunft über die zu Ihrer Person gespeicherten Daten verlangen, deren Berichtigung oder Löschung fordern und sich bei Ihrer Datenschutzaufsichtsbehörde beschweren. Da diese Website nichts erhebt, betrifft eine solche Anfrage nur das, was Sie uns selbst gesendet haben.",
    },
    terms: {
      title: "Nutzungsbedingungen",
      metaDescription:
        "Die Bedingungen für die Nutzung dieser Website und das Senden einer Anfrage.",
      eyebrow: "Rechtliches",
      lead: "Wozu die Nutzung dieser Website beide Seiten verpflichtet – und wozu nicht.",
      enquiryHeading: "Hier wird keine Zahlung entgegengenommen",
      enquiryBody:
        "Auf dieser Website wird keine Zahlung entgegengenommen. Das Senden Ihres Warenkorbs ist eine Bestellanfrage; sie reserviert nichts, berechnet nichts und begründet für sich genommen keinen Vertrag. Eine Bestellung kommt erst zustande, wenn wir Verfügbarkeit, Preis und Lieferung direkt mit Ihnen bestätigt haben.",
      productHeading: "Produktangaben",
      productBody:
        "Die Produktangaben stammen von den Herstellern und werden unverändert wiedergegeben. Sie sind keine medizinische Beratung und ersetzen weder Apotheker noch Arzt. Lesen Sie stets die Packung und die beiliegende Gebrauchsinformation.",
      prescriptionHeading: "Verschreibungspflichtige Artikel",
      prescriptionBody:
        "Als verschreibungspflichtig gekennzeichnete Artikel können nur gegen ein gültiges Rezept abgegeben werden. Die Kennzeichnung folgt der Einstufung des Herstellers.",
      availabilityHeading: "Verfügbarkeit und Preise",
      availabilityBody:
        "Das Sortiment kann unvollständig oder nicht aktuell sein; eine Listung ist kein Verkaufsangebot. Die angegebenen Preise enthalten keine Versandkosten.",
      liabilityHeading: "Haftung",
      liabilityBody:
        "Wir achten auf die Richtigkeit der Website, gewährleisten aber nicht, dass sie fehlerfrei oder durchgehend verfügbar ist. Eine gesetzlich nicht beschränkbare Haftung bleibt hiervon unberührt.",
    },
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

  product: {
    breadcrumb: "Navigationspfad",
    detailsHeading: "Produktangaben",
    aboutHeading: "Über dieses Produkt",
    labels: {
      company: "Hersteller",
      strength: "Stärke und Form",
      packSize: "Packungsgröße",
      category: "Kategorie",
      prescription: "Rezeptpflicht",
    },
    prescriptionYes: "Erforderlich",
    prescriptionNo: "Nicht erforderlich",
    prescriptionNotice:
      "Für diesen Artikel ist ein gültiges Rezept erforderlich. Wir fragen es vor Abschluss der Bestellung ab.",
    sourceNotice:
      "Die Produktangaben stammen vom Hersteller und werden unverändert wiedergegeben.",
    addToCart: "In den Warenkorb",
    buyNow: "Jetzt kaufen",
    inCart: "Im Warenkorb",
    removeFromCart: "Aus dem Warenkorb entfernen",
    askAbout: "Frage zu diesem Produkt",
    relatedHeading: "Weitere Artikel aus diesem Bereich",
    metaDescription:
      "{name} von {company} – {strength}, {packSize}. Angaben ansehen und zur Anfrage hinzufügen.",
  },

  cart: {
    title: "Ihr Warenkorb",
    metaDescription:
      "Prüfen Sie die hinzugefügten Produkte und senden Sie sie uns als eine gesammelte Anfrage.",
    eyebrow: "Warenkorb",
    lead: "Alles, was Sie hinzugefügt haben, an einem Ort. Senden Sie ihn ab – wir melden uns mit Verfügbarkeit und den nächsten Schritten.",
    headerLabel: "Warenkorb, {count} Artikel",
    headerLabelEmpty: "Warenkorb, leer",
    headerLabelOne: "Warenkorb, 1 Artikel",
    emptyTitle: "Ihr Warenkorb ist leer",
    emptyBody:
      "Fügen Sie Produkte aus dem Sortiment hinzu – sie sammeln sich hier, damit Sie mehrere Artikel auf einmal senden können statt einzeln.",
    browseProducts: "Produkte ansehen",
    itemsHeading: "Artikel",
    remove: "Entfernen",
    clearAll: "Liste leeren",
    sendHeading: "Zur Kasse",
    sendLead:
      "Auf dieser Website wird keine Zahlung entgegengenommen. Über die Schaltflächen unten öffnet sich Ihr eigenes E-Mail-Programm oder WhatsApp mit dem bereits ausgeschriebenen Warenkorb. Gesendet wird erst, wenn Sie dort auf Senden drücken.",
    sendByEmail: "Warenkorb per E-Mail senden",
    sendByWhatsApp: "Warenkorb per WhatsApp senden",
    subject: "Produktanfrage",
    messageIntro: "Guten Tag, ich möchte die folgenden Produkte bestellen:",
    noChannel:
      "Es ist noch keine Kontaktadresse hinterlegt, daher gibt es kein Ziel für den Versand. Sobald eine E-Mail-Adresse oder WhatsApp-Nummer eingetragen ist, funktioniert dieser Bereich.",
    notAnOrder:
      "Das Senden Ihres Warenkorbs ist eine Anfrage und noch keine abgeschlossene Bestellung. Es wird nichts reserviert, berechnet oder versandt, bevor wir es mit Ihnen bestätigt haben.",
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
