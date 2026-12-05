export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface DishItem {
  id: string;
  name: string;
  restaurant: string;
  rating: string;
  prepTime: string;
  price: number; // Exact dine-in menu price in INR
  legacyExtra: number; // Extra fees/markup on legacy aggregators in INR
  image: string;
  category: 'Trending Now' | 'Quick Bites' | 'Late Night Cravings' | 'Exclusive Deals';
  tag: string;
  description: string;
  addons: AddonOption[];
}

export interface CategoryTile {
  id: DishItem['category'];
  label: string;
  sub: string;
  image: string;
  badge: string;
}

export const DELHI_LOCATIONS = [
  { id: 'Hauz Khas, New Delhi', zone: 'Phase 1 • Zero-Fee Live', eta: '18-24 mins' },
  { id: 'Rajouri Garden, West Delhi', zone: 'Founding Hub', eta: '15-22 mins' },
  { id: 'Khan Market, New Delhi', zone: 'Express Drop', eta: '20-26 mins' },
  { id: 'Saket, South Delhi', zone: 'Late Night Zone', eta: '22-28 mins' },
];

export const HERO_FEATURED_DISH: DishItem = {
  id: 'smash-double-oklahoma',
  name: 'Double Oklahoma Smash Burger',
  restaurant: 'Smash & Co.',
  rating: '4.8',
  prepTime: '18 mins',
  price: 189,
  legacyExtra: 68,
  image: '/images/smash-burger-hero.jpg',
  category: 'Trending Now',
  tag: 'REAL MENU PRICE',
  description:
    'Two lacy seared smash patties with aged sharp cheddar, charred sweet onions, and house pickles on toasted potato brioche.',
  addons: [
    { id: 'extra-cheddar', label: 'Extra Aged Cheddar Slice', price: 30 },
    { id: 'truffle-mayo', label: 'Black Truffle Herb Mayo', price: 25 },
    { id: 'jalapenos', label: 'Crispy Pickled Jalapeños', price: 20 },
  ],
};

export const STACKED_PARTNERS: DishItem[] = [
  {
    id: 'buns-truffle-melt',
    name: 'Brioche Truffle Herb Melt',
    restaurant: 'Buns & Bakes',
    rating: '4.8',
    prepTime: '16 mins',
    price: 219,
    legacyExtra: 76,
    image: '/images/buns-bakes.jpg',
    category: 'Quick Bites',
    tag: 'FRESH BAKED',
    description:
      'Warm butter-glazed artisan brioche buns stuffed with herbed mozzarella, roasted garlic butter, and caramelized shallots.',
    addons: [
      { id: 'garlic-dip', label: 'Roasted Garlic Aioli Tub', price: 25 },
      { id: 'extra-bun', label: 'Mini Garlic Brioche Knot', price: 45 },
    ],
  },
  {
    id: 'bombay-crispy-chicken',
    name: 'Spiced Masala Crunch Burger',
    restaurant: 'Bombay Burger Co.',
    rating: '4.6',
    prepTime: '20 mins',
    price: 169,
    legacyExtra: 62,
    image: '/images/bombay-burger.jpg',
    category: 'Exclusive Deals',
    tag: '₹0 FEE DEAL',
    description:
      'Buttermilk-brined crispy chicken fillet tossed in Tellicherry pepper glaze, crunchy mint slaw, and toasted sesame bun.',
    addons: [
      { id: 'peri-dust', label: 'Peri-Peri Crinkle Fries', price: 65 },
      { id: 'mint-ranch', label: 'Mint-Coriander Ranch', price: 20 },
    ],
  },
];

export const MARKETPLACE_MENU: DishItem[] = [
  HERO_FEATURED_DISH,
  ...STACKED_PARTNERS,
  {
    id: 'loaded-truffle-fries',
    name: 'Loaded Parmesan Truffle Fries',
    restaurant: 'Midnight Skillet',
    rating: '4.9',
    prepTime: '15 mins',
    price: 149,
    legacyExtra: 54,
    image: '/images/late-night-bites.jpg',
    category: 'Late Night Cravings',
    tag: 'OPEN TILL 3 AM',
    description:
      'Hand-cut shoestring potatoes tossed in rosemary salt, aged parmesan snow, and smoky chipotle drizzle.',
    addons: [
      { id: 'cheese-sauce', label: 'Warm Cheddar Pour', price: 35 },
      { id: 'peri-sprinkle', label: 'Extra Chili Flake Dust', price: 15 },
    ],
  },
  {
    id: 'awadhi-dum-biryani',
    name: 'Awadhi Gosht Dum Biryani',
    restaurant: 'Copper & Clay',
    rating: '4.9',
    prepTime: '24 mins',
    price: 329,
    legacyExtra: 98,
    image: '/images/biryani-thumb.webp',
    category: 'Trending Now',
    tag: 'CHEF SIGNATURE',
    description:
      'Slow-sealed earthen pot saffron basmati rice layered with caramelized onions, mint, and signature Delhi spices. Served with burani raita.',
    addons: [
      { id: 'extra-raita', label: 'Extra Smoked Burani Raita', price: 30 },
      { id: 'mirchi-salan', label: 'Hyderabad Mirchi Ka Salan', price: 45 },
    ],
  },
  {
    id: 'tandoori-smash-tacos',
    name: 'Smoky Tandoori Smash Tacos',
    restaurant: 'Late Night Club',
    rating: '4.7',
    prepTime: '19 mins',
    price: 249,
    legacyExtra: 82,
    image: '/images/late-night-bites.jpg',
    category: 'Late Night Cravings',
    tag: '2 PCS SET',
    description:
      'Char-grilled soft flatbread tacos packed with smoky spiced chicken, pickled red onions, lime crema, and crisp micro-herbs.',
    addons: [
      { id: 'guac-scoop', label: 'Fresh Avocado Lime Mash', price: 50 },
      { id: 'hot-sauce', label: 'Bhoot Jolokia Drizzle', price: 20 },
    ],
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'Trending Now',
    label: 'Trending Now',
    sub: 'Most ordered locally',
    image: '/images/smash-burger-hero.jpg',
    badge: '4.8★+',
  },
  {
    id: 'Quick Bites',
    label: 'Quick Bites',
    sub: 'Under 20 mins',
    image: '/images/buns-bakes.jpg',
    badge: '₹149–₹219',
  },
  {
    id: 'Late Night Cravings',
    label: 'Late Night Cravings',
    sub: 'Hot till 3 AM',
    image: '/images/late-night-bites.jpg',
    badge: 'NO SURGE',
  },
  {
    id: 'Exclusive Deals',
    label: 'Exclusive Deals',
    sub: 'Exact menu price',
    image: '/images/bombay-burger.jpg',
    badge: '₹0 FEE',
  },
];
