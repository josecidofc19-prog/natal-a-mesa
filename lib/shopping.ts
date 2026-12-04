export type AisleCategory =
  | "Açougue"
  | "Hortifrúti"
  | "Mercearia"
  | "Laticínios & Ovos";

export type UnitKind = "g" | "kg" | "ml" | "l" | "un";

export interface ScaledIngredient {
  id: string;
  name: string;
  quantity: number;
  unit: UnitKind;
  aisle: AisleCategory;
  dampedScaling?: boolean;
  scalingMode?: "linear" | "damped" | "fixed";
}

export interface CeiaRecipeItem {
  id: string;
  title: string;
  slot: "main" | "sides" | "salads" | "desserts" | "drinks";
  baseServings: number;
  ingredients: ScaledIngredient[];
}

export interface ConsolidatedShoppingItem {
  key: string;
  name: string;
  aisle: AisleCategory;
  formattedAmount: string;
}

export const AISLE_ORDER: AisleCategory[] = [
  "Açougue",
  "Hortifrúti",
  "Mercearia",
  "Laticínios & Ovos",
];

export function getScaleFactor(
  guests: number,
  baseServings: number,
  dampedScaling = false
): number {
  const safeGuests = Math.max(1, guests);
  const safeBase = Math.max(1, baseServings);

  const ratio = safeGuests / safeBase;

  if (!dampedScaling || ratio <= 1) {
    return ratio;
  }

  return Math.pow(ratio, 0.65);
}

export function scaleIngredientQuantity(
  ing: ScaledIngredient,
  guests: number,
  baseServings: number
): number {
  const mode = ing.scalingMode ?? (ing.dampedScaling ? "damped" : "linear");
  if (mode === "fixed") return ing.quantity;
  const factor = getScaleFactor(guests, baseServings, mode === "damped");
  return ing.quantity * factor;
}

function normalizeName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function toBaseUnit(quantity: number, unit: UnitKind): { quantity: number; family: "mass" | "vol" | "un" } {
  if (unit === "kg") return { quantity: quantity * 1000, family: "mass" };
  if (unit === "g") return { quantity, family: "mass" };
  if (unit === "l") return { quantity: quantity * 1000, family: "vol" };
  if (unit === "ml") return { quantity, family: "vol" };
  return { quantity, family: "un" };
}

export function roundCulinary(
  quantity: number,
  unit: UnitKind
): { quantity: number; unit: UnitKind } {
  if (unit === "un") {
    return { quantity: Math.max(1, Math.round(quantity)), unit: "un" };
  }

  if (unit === "g" && quantity >= 1000) {
    return roundCulinary(quantity / 1000, "kg");
  }
  if (unit === "ml" && quantity >= 1000) {
    return roundCulinary(quantity / 1000, "l");
  }

  if (unit === "kg" || unit === "l") {
    const rounded = Math.max(0.25, Math.round(quantity * 4) / 4);
    return { quantity: rounded, unit };
  }

  if (quantity >= 100) {
    return { quantity: Math.round(quantity / 50) * 50, unit };
  }

  if (quantity >= 10) {
    return { quantity: Math.round(quantity), unit };
  }

  return { quantity: Math.max(1, Math.round(quantity * 10) / 10), unit };
}

export function formatPtBrAmount(quantity: number, unit: UnitKind): string {
  const rounded = roundCulinary(quantity, unit);
  const formatted = new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: rounded.unit === "kg" || rounded.unit === "l" ? 2 : 1,
  }).format(rounded.quantity);
  return `${formatted} ${rounded.unit}`;
}

export function consolidateShoppingList(
  recipes: CeiaRecipeItem[],
  guests: number
): ConsolidatedShoppingItem[] {
  const map = new Map<
    string,
    { name: string; aisle: AisleCategory; baseQty: number; family: "mass" | "vol" | "un" }
  >();

  for (const recipe of recipes) {
    for (const ing of recipe.ingredients) {
      const scaled = scaleIngredientQuantity(ing, guests, recipe.baseServings);
      const { quantity: baseQty, family } = toBaseUnit(scaled, ing.unit);
      const key = `${normalizeName(ing.name)}::${family}`;
      const existing = map.get(key);
      if (existing) {
        existing.baseQty += baseQty;
      } else {
        map.set(key, {
          name: ing.name.trim(),
          aisle: ing.aisle,
          baseQty,
          family,
        });
      }
    }
  }

  const items: ConsolidatedShoppingItem[] = [];
  for (const [key, entry] of map.entries()) {
    const rawUnit: UnitKind =
      entry.family === "mass" ? "g" : entry.family === "vol" ? "ml" : "un";
    items.push({
      key,
      name: entry.name,
      aisle: entry.aisle,
      formattedAmount: formatPtBrAmount(entry.baseQty, rawUnit),
    });
  }

  return items.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}
