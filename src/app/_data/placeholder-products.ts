import type { CategoryKey, Product } from "./products";

/**
 * Placeholder catalogue.
 *
 * Every name, brand and price here is invented, so the store presents as a
 * finished site before the real listings arrive. Because none of these
 * correspond to an actual medicine, no dosage or treatment information is
 * being asserted about anything real.
 *
 * Real listings go in `products.ts`. When that file has entries this one stops
 * being used and can be deleted.
 */

const item = (
  slug: string,
  name: string,
  company: string,
  strengthEn: string,
  strengthDe: string,
  packEn: string,
  packDe: string,
  priceMinor: number,
  category: CategoryKey,
  usageEn: string,
  usageDe: string,
  prescriptionRequired = false,
): Product => ({
  slug,
  name,
  company,
  strength: { en: strengthEn, de: strengthDe },
  packSize: { en: packEn, de: packDe },
  priceMinor,
  prescriptionRequired,
  category,
  usage: { en: usageEn, de: usageDe },
  listed: true,
});

export const placeholderProducts: Product[] = [
  item("algexin-500", "Algexin", "Northwind Labs",
    "500 mg tablet", "500 mg Tablette", "Pack of 16", "16 Stück", 549, "pain-relief",
    "Everyday relief for headache, toothache and muscular aches.",
    "Zur Linderung von Kopf-, Zahn- und Muskelschmerzen im Alltag."),

  item("algexin-forte", "Algexin Forte", "Northwind Labs",
    "1000 mg tablet", "1000 mg Tablette", "Pack of 8", "8 Stück", 799, "pain-relief",
    "A stronger option for persistent aches, in a smaller pack.",
    "Höher dosiert bei anhaltenden Schmerzen, in einer kleineren Packung."),

  item("flexaride", "Flexaride", "Aurora Health",
    "Gel 60 g", "Gel 60 g", "Single tube", "1 Tube", 1049, "pain-relief",
    "A topical gel for joint and muscle discomfort.",
    "Gel zum Auftragen bei Gelenk- und Muskelbeschwerden."),

  item("thermarex", "Thermarex", "Veridian Health",
    "200 mg capsule", "200 mg Kapsel", "Pack of 24", "24 Stück", 1099, "cold-flu",
    "Eases the aches and blocked feeling that come with a cold.",
    "Lindert Gliederschmerzen und das Druckgefühl bei einer Erkältung."),

  item("rhinolyte", "Rhinolyte", "Veridian Health",
    "Nasal spray 15 ml", "Nasenspray 15 ml", "Single bottle", "1 Flasche", 899, "cold-flu",
    "A saline spray to clear and soothe a blocked nose.",
    "Meerwasser-Spray, das die verstopfte Nase befreit und beruhigt."),

  item("tussivar", "Tussivar", "Meridian Pharma",
    "Syrup 120 ml", "Saft 120 ml", "Single bottle", "1 Flasche", 949, "cold-flu",
    "A soothing syrup for a dry, tickly cough.",
    "Beruhigender Saft bei trockenem Reizhusten."),

  item("histaclear", "Histaclear", "Meridian Pharma",
    "10 mg tablet", "10 mg Tablette", "Pack of 30", "30 Stück", 1249, "allergy",
    "Once-daily relief from sneezing, itching and watery eyes.",
    "Einmal täglich gegen Niesreiz, Juckreiz und tränende Augen."),

  item("pollenex", "Pollenex", "Aurora Health",
    "Eye drops 10 ml", "Augentropfen 10 ml", "Single bottle", "1 Flasche", 799, "allergy",
    "Drops for itchy, irritated eyes during pollen season.",
    "Augentropfen bei juckenden, gereizten Augen während der Pollenzeit."),

  item("gastrocalm", "Gastrocalm", "Meridian Pharma",
    "20 mg tablet", "20 mg Tablette", "Pack of 14", "14 Stück", 899, "digestive",
    "Settles heartburn and acid discomfort after meals.",
    "Lindert Sodbrennen und Säurebeschwerden nach dem Essen."),

  item("digestiva", "Digestiva", "Northwind Labs",
    "Sachets 5 g", "Beutel 5 g", "Pack of 20", "20 Stück", 1149, "digestive",
    "A fibre sachet that supports regular digestion.",
    "Ballaststoff-Beutel zur Unterstützung einer regelmäßigen Verdauung."),

  item("vitalis-d3", "Vitalis D3", "Aurora Nutrition",
    "1000 IU tablet", "1000 I.E. Tablette", "Pack of 90", "90 Stück", 1399, "vitamins",
    "A daily vitamin D supplement for bones and immunity.",
    "Tägliches Vitamin-D-Präparat für Knochen und Immunsystem."),

  item("ferrovita", "Ferrovita", "Aurora Nutrition",
    "14 mg tablet", "14 mg Tablette", "Pack of 60", "60 Stück", 1199, "vitamins",
    "An iron supplement for people with low dietary intake.",
    "Eisenpräparat bei geringer Eisenzufuhr über die Ernährung."),

  item("immunex-c", "Immunex C", "Veridian Health",
    "500 mg tablet", "500 mg Tablette", "Pack of 60", "60 Stück", 999, "vitamins",
    "A vitamin C supplement for everyday immune support.",
    "Vitamin-C-Präparat zur täglichen Unterstützung des Immunsystems."),

  item("dermasoothe", "Dermasoothe", "Aurora Nutrition",
    "Cream 50 g", "Creme 50 g", "Single tube", "1 Tube", 1199, "skin-care",
    "A fragrance-free cream for dry and irritated skin.",
    "Parfümfreie Creme für trockene und gereizte Haut."),

  item("clarisol", "Clarisol", "Meridian Pharma",
    "Wash 150 ml", "Waschlotion 150 ml", "Single bottle", "1 Flasche", 1349, "skin-care",
    "A daily wash for skin prone to blemishes.",
    "Tägliche Waschlotion für zu Unreinheiten neigende Haut."),

  item("cardiovex", "Cardiovex", "Northwind Labs",
    "5 mg tablet", "5 mg Tablette", "Pack of 28", "28 Stück", 2450, "heart-health",
    "A once-daily tablet prescribed to help manage blood pressure.",
    "Verschreibungspflichtige Tablette zur einmal täglichen Einnahme bei Bluthochdruck.",
    true),

  item("respiravent", "Respiravent", "Meridian Pharma",
    "Inhaler 100 mcg", "Dosieraerosol 100 µg", "Single unit", "1 Stück", 2899, "respiratory",
    "A prescribed reliever inhaler for shortness of breath.",
    "Verschreibungspflichtiges Bedarfsspray bei Atemnot.",
    true),

  item("glucostat", "Glucostat", "Veridian Health",
    "500 mg tablet", "500 mg Tablette", "Pack of 56", "56 Stück", 2150, "diabetes",
    "A prescribed tablet used to help control blood sugar.",
    "Verschreibungspflichtige Tablette zur Unterstützung der Blutzuckerkontrolle.",
    true),
];
