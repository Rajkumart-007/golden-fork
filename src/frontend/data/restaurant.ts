import type {
  ExperiencePillar,
  FeaturedDish,
  NavLinkItem,
  RestaurantInfo,
} from "@frontend/types/restaurant";

export const RESTAURANT_INFO: RestaurantInfo = {
  name: "THE GOLDEN FORK",
  tagline: "Contemporary Tasting & Wood-Fired Gastronomy",
  established: "Est. 2018",
  address: "742 Mercer Atelier Row, Suite 100, New York, NY 10013",
  phone: "+1 (212) 555-0194",
  email: "concierge@thegoldenfork.example",
  hours: [
    { days: "Tue – Thu", time: "5:30 PM – 10:30 PM" },
    { days: "Fri – Sat", time: "5:00 PM – 11:30 PM" },
    { days: "Sunday", time: "5:00 PM – 9:30 PM" },
    { days: "Monday", time: "Closed" },
  ],
};

export const LANDING_NAV_LINKS: ReadonlyArray<NavLinkItem> = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#featured-menu" },
  { label: "Contact", href: "#contact" },
];

export const FEATURED_DISHES: ReadonlyArray<FeaturedDish> = [
  {
    id: "a5-wagyu-tenderloin",
    name: "A5 Miyazaki Wagyu Tenderloin",
    subtitle: "Charred leek ash, black Périgord truffle jus",
    course: "Main Course",
    price: "$78",
    description:
      "Seared over Japanese binchotan charcoal to a delicate crust, rested in smoked bone marrow butter and finished with aged black truffle reduction.",
    tastingNotes: "Silky marbling, deep umami, subtle wood-smoke finish.",
    dietaryTag: "Gluten-Free",
    image: "/images/food/wagyu-tenderloin.jpg",
    imageAlt:
      "Seared A5 Wagyu beef tenderloin plated with black truffle jus on dark ceramic",
  },
  {
    id: "black-truffle-risotto",
    name: "Acquerello Black Truffle Risotto",
    subtitle: "36-month Parmigiano-Reggiano, shaved winter truffle",
    course: "Signature Primo",
    price: "$46",
    description:
      "Seven-year aged Acquerello carnaroli rice slowly emulsified with roasted porcini dashi, cultured alpine butter, and generous shavings of black truffle.",
    tastingNotes: "Velvety texture, nutty aged cheese, earthy aromatic warmth.",
    dietaryTag: "Vegetarian",
    image: "/images/food/black-truffle-risotto.jpg",
    imageAlt:
      "Creamy black truffle risotto with shaved truffle in a dark stoneware bowl",
  },
  {
    id: "hokkaido-scallops",
    name: "Seared Hokkaido Scallops",
    subtitle: "Saffron beurre blanc, Oscietra caviar, sea fennel",
    course: "First Course",
    price: "$42",
    description:
      "Hand-harvested Hokkaido scallops caramelized in clarified butter, served over delicate saffron emulsion and crowned with sustainably sourced Oscietra caviar.",
    tastingNotes: "Sweet oceanic richness, bright citrus-saffron lift.",
    dietaryTag: "Gluten-Free",
    image: "/images/food/seared-scallops.jpg",
    imageAlt:
      "Pan-seared Hokkaido scallops with saffron beurre blanc and caviar on dark slate",
  },
];

export const EXPERIENCE_PILLARS: ReadonlyArray<ExperiencePillar> = [
  {
    id: "quality-ingredients",
    eyebrow: "01 / Provenance",
    title: "Quality Ingredients",
    description:
      "Every course begins with single-origin harvests, line-caught coastal seafood, and micro-lot heritage produce delivered each morning.",
  },
  {
    id: "expert-chefs",
    eyebrow: "02 / Craftsmanship",
    title: "Expert Chefs",
    description:
      "Led by Chef Julien Vance, our brigade pairs classic French precision with open-hearth Japanese grilling and modern restraint.",
  },
  {
    id: "fresh-preparation",
    eyebrow: "03 / Rhythm",
    title: "Fresh Preparation",
    description:
      "Stocks simmer for twenty-four hours, sauces are whisked to order, and every plate leaves the pass at its exact peak of warmth.",
  },
];
