/* SAMPLE DATA for layout and testing only. Stage 4 replaces this file with Supabase queries.
   Prices are deliberately absent: none have been supplied. */
import { categories } from "./business";

export type Product = { slug: string; name: string; category: string; description: string; unit: string };
export type Pack = { slug: string; name: string; type: string; description: string };

export const products: Product[] = categories.map((category, i) => ({
  slug: `sample-product-${i + 1}`, name: `Sample product ${i + 1}`, category,
  description: "A short description of the cut goes here.", unit: "per kg",
}));

export const packTypes = ["Braai packs", "Family bundles", "Weekend specials", "Promotional packages", "Group and event packages"] as const;
export const packs: Pack[] = packTypes.map((type, i) => ({
  slug: `sample-pack-${i + 1}`, name: `Sample offer ${i + 1}`, type, description: "What is in the pack will be listed here.",
}));

export function filterProducts(list: Product[], category: string, query: string) {
  const q = query.trim().toLowerCase();
  return list.filter((p) => (!category || p.category === category) && (!q || `${p.name} ${p.description}`.toLowerCase().includes(q)));
}
