import type { MenuCategory, MenuItem } from "@frontend/types/menu";

export const DEMO_TABLES: ReadonlyArray<number> = [1, 2, 3, 4, 5];

export const DEMO_TAX_RATE = 0.05; // 5% illustrative GST estimate

export const MENU_CATEGORIES: ReadonlyArray<MenuCategory> = [
  { id: "all", label: "All Items" },
  { id: "starters", label: "Starters" },
  { id: "main-course", label: "Main Course" },
  { id: "biryani", label: "Biryani" },
  { id: "pizza", label: "Pizza" },
  { id: "burgers", label: "Burgers" },
  { id: "desserts", label: "Desserts" },
  { id: "beverages", label: "Beverages" },
];

export const MENU_ITEMS: ReadonlyArray<MenuItem> = [
  {
    id: "truffle-paneer-tikka",
    name: "Charred Truffle Paneer Tikka",
    description:
      "Artisanal cottage cheese marinated in smoked yogurt, black truffle oil, and Tellicherry pepper.",
    fullDescription:
      "Pressed house-made malai paneer skewered and blistered over glowing charcoal, brushed with white truffle butter and served alongside charred mint-coriander emulsion.",
    category: "starters",
    priceInr: 680,
    dietary: "veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "15 mins",
    image: "/images/food/truffle-paneer-tikka.jpg",
    imageAlt: "Charred truffle paneer tikka skewers with mint emulsion",
    ingredients: [
      "Malai Paneer",
      "Hung Curd",
      "Black Truffle Oil",
      "Tellicherry Pepper",
      "Fresh Mint",
    ],
    allergens: ["Dairy"],
    nutrition: { calories: 390, proteinG: 21, carbsG: 14, fatG: 28 },
    models: {
      glb: "/models/truffle-paneer-tikka.glb",
      usdz: "/models/truffle-paneer-tikka.usdz",
    },
  },
  {
    id: "a5-wagyu-tenderloin",
    name: "A5 Miyazaki Wagyu Tenderloin",
    description:
      "Binchotan-seared Wagyu tenderloin with charred leek ash and black Périgord truffle jus.",
    fullDescription:
      "Prime A5 Miyazaki Wagyu tenderloin seared over Japanese binchotan charcoal, rested in smoked bone marrow butter and finished with 24-hour black truffle reduction.",
    category: "main-course",
    priceInr: 3450,
    dietary: "non-veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "22 mins",
    image: "/images/food/wagyu-tenderloin.jpg",
    imageAlt: "Seared A5 Wagyu tenderloin with black truffle jus",
    ingredients: [
      "A5 Wagyu Tenderloin",
      "Black Truffle Jus",
      "Leek Ash",
      "Smoked Marrow Butter",
      "Micro Sorrel",
    ],
    allergens: ["Dairy"],
    nutrition: { calories: 640, proteinG: 42, carbsG: 9, fatG: 48 },
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    description:
      "Aged basmati rice slow-cooked under pastry seal with spiced herb-marinated chicken, saffron, and crisp shallots.",
    fullDescription:
      "Long-grain Dehraduni basmati layered with slow-braised free-range chicken, caramelized shallots, Kashmiri saffron milk, and fresh mint, sealed and steamed in a traditional copper handi.",
    category: "biryani",
    priceInr: 980,
    dietary: "non-veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "25 mins",
    image: "/images/food/royal-dum-biryani.jpg",
    imageAlt: "Chicken Biryani served in a dark hammered copper handi",
    ingredients: [
      "Aged Basmati Rice",
      "Free-Range Chicken",
      "Kashmiri Saffron",
      "Crisp Shallots",
      "Mint & Rosewater",
    ],
    allergens: ["Dairy", "Tree Nuts"],
    nutrition: { calories: 660, proteinG: 38, carbsG: 68, fatG: 26 },
  },
  {
    id: "truffle-burrata-pizza",
    name: "Wild Mushroom & Burrata Pizza",
    description:
      "48-hour fermented sourdough crust topped with Pugliese burrata, chanterelles, and thyme.",
    fullDescription:
      "Hand-stretched sourdough baked in our 450°C stone oven, finished with roasted wild chanterelles, creamy Pugliese burrata, and cold-pressed truffle oil.",
    category: "pizza",
    priceInr: 1090,
    dietary: "veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "16 mins",
    image: "/images/food/truffle-burrata-pizza.jpg",
    imageAlt: "Wood-fired wild mushroom and burrata sourdough pizza",
    ingredients: [
      "48h Sourdough",
      "Pugliese Burrata",
      "Wild Chanterelles",
      "Lemon Thyme",
      "Truffle Oil",
    ],
    allergens: ["Gluten", "Dairy"],
    nutrition: { calories: 690, proteinG: 26, carbsG: 74, fatG: 31 },
  },
  {
    id: "wagyu-brioche-burger",
    name: "Wagyu & Aged Cheddar Brioche Burger",
    description:
      "Double-seared Wagyu patty, 18-month aged cheddar, caramelized shallots, and truffle aioli.",
    fullDescription:
      "Juicy seared Wagyu beef patty on a toasted butter brioche bun with melted 18-month sharp cheddar, balsamic-braised onions, and house black-garlic truffle aioli.",
    category: "burgers",
    priceInr: 1180,
    dietary: "non-veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "18 mins",
    image: "/images/food/wagyu-brioche-burger.jpg",
    imageAlt: "Gourmet Wagyu cheeseburger in toasted brioche bun",
    ingredients: [
      "Wagyu Beef Patty",
      "Butter Brioche",
      "Aged Cheddar",
      "Caramelized Shallots",
      "Black Garlic Aioli",
    ],
    allergens: ["Gluten", "Dairy", "Egg"],
    nutrition: { calories: 820, proteinG: 44, carbsG: 48, fatG: 49 },
  },
  {
    id: "gold-chocolate-tart",
    name: "Valrhona 70% Gold Chocolate Tart",
    description:
      "Warm dark chocolate ganache tart with roasted hazelnut praline, gold leaf, and espresso gelato.",
    fullDescription:
      "Single-origin Valrhona Guanaja 70% dark chocolate baked in a cocoa sablé shell, accented with Piedmont hazelnut crunch, 24k edible gold leaf, and house-churned espresso gelato.",
    category: "desserts",
    priceInr: 690,
    dietary: "veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "12 mins",
    image: "/images/food/gold-chocolate-tart.jpg",
    imageAlt: "Valrhona dark chocolate tart with gold leaf and espresso gelato",
    ingredients: [
      "Valrhona 70% Chocolate",
      "Piedmont Hazelnuts",
      "Cocoa Sablé",
      "Espresso Gelato",
      "Edible Gold Leaf",
    ],
    allergens: ["Gluten", "Dairy", "Tree Nuts"],
    nutrition: { calories: 480, proteinG: 8, carbsG: 44, fatG: 30 },
  },
  {
    id: "mojito",
    name: "Mojito",
    description:
      "Muddled garden mint, fresh Gondhoraj lime, raw cane syrup, and sparkling botanical soda over crystal ice.",
    fullDescription:
      "Classic zero-proof refresher crafted with hand-muddled spearmint leaves, freshly pressed Gondhoraj lime juice, unrefined cane syrup, and chilled artisanal soda over crystal-clear ice.",
    category: "beverages",
    priceInr: 420,
    dietary: "veg",
    isPopular: true,
    isArFeatured: true,
    isAvailable: true,
    prepTime: "5 mins",
    image: "/images/food/saffron-citrus-elixir.jpg",
    imageAlt: "Chilled artisanal Mojito in crystal glass over clear ice",
    ingredients: [
      "Fresh Spearmint",
      "Gondhoraj Lime",
      "Raw Cane Syrup",
      "Sparkling Soda",
      "Crystal Ice",
    ],
    allergens: [],
    nutrition: { calories: 85, proteinG: 0, carbsG: 20, fatG: 0 },
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
