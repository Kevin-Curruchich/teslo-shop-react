import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Price range constants
export const PRICE_RANGES = [
  { id: "any", label: "Cualquier precio", min: undefined, max: undefined },
  { id: "0-50", label: "$0 - $50", min: 0, max: 50 },
  { id: "50-100", label: "$50 - $100", min: 50, max: 100 },
  { id: "100-200", label: "$100 - $200", min: 100, max: 200 },
  { id: "200+", label: "$200+", min: 200, max: undefined },
] as const;

// Parse price string to min and max values
export function parsePriceRange(priceStr: string | null) {
  if (!priceStr || priceStr === "any") {
    return { minPrice: undefined, maxPrice: undefined };
  }

  if (priceStr === "200+") {
    return { minPrice: 200, maxPrice: undefined };
  }

  const [min, max] = priceStr.split("-").map(Number);
  return { minPrice: min, maxPrice: max };
}
