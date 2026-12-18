export type MenuCategoryId = "all" | (string & {});

export type DietaryType = "veg" | "non-veg";

export type VegFilter = "all" | DietaryType;

export type PriceSortOrder = "featured" | "price-asc" | "price-desc";

export interface MenuCategory {
  readonly id: MenuCategoryId;
  readonly label: string;
}

export interface NutritionInfo {
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number;
  readonly fatG: number;
}

export interface FoodModelAssets {
  readonly glb?: string;
  readonly usdz?: string;
}

export interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly fullDescription: string;
  readonly category: string;
  readonly priceInr: number;
  readonly dietary: DietaryType;
  readonly isPopular: boolean;
  readonly isAvailable: boolean;
  readonly prepTime: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly ingredients: ReadonlyArray<string>;
  readonly allergens: ReadonlyArray<string>;
  readonly nutrition: NutritionInfo;
  readonly isArFeatured?: boolean;
  readonly models?: FoodModelAssets;
}

export interface CartItemEntry {
  readonly item: MenuItem;
  readonly quantity: number;
}
