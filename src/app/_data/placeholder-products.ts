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
import type { Product } from "./products";
import { CURRENCY } from "@/lib/catalogue";

const item = (
  slug: string,
  name: string,
  company: string,
  strength: string,
  packSize: string,
  priceMinor: number,
  category: string,
  usage: string,
  prescriptionRequired = false,
): Product => ({
  slug,
  name,
  company,
  strength,
  packSize,
  priceMinor,
  currency: CURRENCY,
  prescriptionRequired,
  category,
  usage,
  listed: true,
});

export const placeholderProducts: Product[] = [
  item("algexin-500", "Algexin", "Northwind Labs", "500 mg tablet", "Pack of 16", 549, "Pain relief", "Everyday relief for headache, toothache and muscular aches."),
  item("algexin-forte", "Algexin Forte", "Northwind Labs", "1000 mg tablet", "Pack of 8", 799, "Pain relief", "A stronger option for persistent aches, in a smaller pack."),
  item("flexaride", "Flexaride", "Aurora Health", "Gel 60 g", "Single tube", 1049, "Pain relief", "A topical gel for joint and muscle discomfort."),
  item("thermarex", "Thermarex", "Veridian Health", "200 mg capsule", "Pack of 24", 1099, "Cold & flu", "Eases the aches and blocked feeling that come with a cold."),
  item("rhinolyte", "Rhinolyte", "Veridian Health", "Nasal spray 15 ml", "Single bottle", 899, "Cold & flu", "A saline spray to clear and soothe a blocked nose."),
  item("tussivar", "Tussivar", "Meridian Pharma", "Syrup 120 ml", "Single bottle", 949, "Cold & flu", "A soothing syrup for a dry, tickly cough."),
  item("histaclear", "Histaclear", "Meridian Pharma", "10 mg tablet", "Pack of 30", 1249, "Allergy", "Once-daily relief from sneezing, itching and watery eyes."),
  item("pollenex", "Pollenex", "Aurora Health", "Eye drops 10 ml", "Single bottle", 799, "Allergy", "Drops for itchy, irritated eyes during pollen season."),
  item("gastrocalm", "Gastrocalm", "Meridian Pharma", "20 mg tablet", "Pack of 14", 899, "Digestive", "Settles heartburn and acid discomfort after meals."),
  item("digestiva", "Digestiva", "Northwind Labs", "Sachets 5 g", "Pack of 20", 1149, "Digestive", "A fibre sachet that supports regular digestion."),
  item("vitalis-d3", "Vitalis D3", "Aurora Nutrition", "1000 IU tablet", "Pack of 90", 1399, "Vitamins", "A daily vitamin D supplement for bones and immunity."),
  item("ferrovita", "Ferrovita", "Aurora Nutrition", "14 mg tablet", "Pack of 60", 1199, "Vitamins", "An iron supplement for people with low dietary intake."),
  item("immunex-c", "Immunex C", "Veridian Health", "500 mg tablet", "Pack of 60", 999, "Vitamins", "A vitamin C supplement for everyday immune support."),
  item("dermasoothe", "Dermasoothe", "Aurora Nutrition", "Cream 50 g", "Single tube", 1199, "Skin care", "A fragrance-free cream for dry and irritated skin."),
  item("clarisol", "Clarisol", "Meridian Pharma", "Wash 150 ml", "Single bottle", 1349, "Skin care", "A daily wash for skin prone to blemishes."),
  item("cardiovex", "Cardiovex", "Northwind Labs", "5 mg tablet", "Pack of 28", 2450, "Heart health", "A once-daily tablet prescribed to help manage blood pressure.", true),
  item("respiravent", "Respiravent", "Meridian Pharma", "Inhaler 100 mcg", "Single unit", 2899, "Respiratory", "A prescribed reliever inhaler for shortness of breath.", true),
  item("glucostat", "Glucostat", "Veridian Health", "500 mg tablet", "Pack of 56", 2150, "Diabetes care", "A prescribed tablet used to help control blood sugar.", true),
];

export function placeholderCategories(): string[] {
  return [
    ...new Set(placeholderProducts.map((p) => p.category!)),
  ].sort();
}
