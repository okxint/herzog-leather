// =============================================================================
// HERZOG — Artisanal German Leather Goods
// Product Data & Utilities
// =============================================================================

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type Category = "wallets" | "belts" | "bags";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  color: string;
  image: string;
  badge?: "NEW" | "BESTSELLER" | "LIMITED" | "ATELIER";
  rating: number;
  reviews: number;
  inStock: boolean;
  edition?: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

// -----------------------------------------------------------------------------
// Import product data from category files
// -----------------------------------------------------------------------------

import { wallets } from "./data/wallets";
import { belts } from "./data/belts";
import { bags } from "./data/bags";

export const products: Product[] = [...wallets, ...belts, ...bags];

// -----------------------------------------------------------------------------
// Categories
// -----------------------------------------------------------------------------

export const categories: CategoryInfo[] = [
  {
    id: "wallets",
    name: "Wallets",
    description:
      "From slim bifolds to aluminium pop-up cases. TÜV-certified RFID protection, small-batch production, and leathers that develop character.",
    image:
      "https://images.pexels.com/photos/1174750/pexels-photo-1174750.jpeg?auto=compress&cs=tinysrgb&w=600",
    productCount: wallets.length,
  },
  {
    id: "belts",
    name: "Belts",
    description:
      "Single-piece construction, hand-burnished edges, and buckles in brushed palladium, antique brass, or gunmetal. Built to outlast trends.",
    image:
      "https://images.pexels.com/photos/3023670/pexels-photo-3023670.jpeg?auto=compress&cs=tinysrgb&w=600",
    productCount: belts.length,
  },
  {
    id: "bags",
    name: "Travel Bags",
    description:
      "From the boardroom to the weekend — weekenders, briefcases, and messenger bags engineered for the modern professional. Every bag is numbered.",
    image:
      "https://images.pexels.com/photos/1058959/pexels-photo-1058959.jpeg?auto=compress&cs=tinysrgb&w=600",
    productCount: bags.length,
  },
];

// -----------------------------------------------------------------------------
// Utility Functions
// -----------------------------------------------------------------------------

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge).slice(0, 8);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.badge === "BESTSELLER").slice(0, 8);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.id === slug);
}
