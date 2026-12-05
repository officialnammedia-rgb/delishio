export type FoodCategory =
  | 'Burgers'
  | 'Biryani & Bowls'
  | 'Bakes & Melts'
  | 'Fries & Tacos'
  | 'Late Night'
  | 'Desserts';

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface DishItem {
  id: string;
  restaurantId: string;
  restaurant: string;
  name: string;
  rating: string;
  prepTime: string;
  price: number; // Exact dine-in menu price in INR
  legacyExtra: number; // Extra fees/markup avoided vs legacy apps in INR
  image: string;
  category: FoodCategory;
  menuGroup: 'Signatures' | 'Combos & Sides' | 'Add-ons';
  isVeg?: boolean;
  bestseller?: boolean;
  description: string;
  addons: AddonOption[];
}

export interface RestaurantInfo {
  id: string;
  name: string;
  cuisine: string;
  area: string;
  distance: string;
  rating: string;
  reviewsCount: string;
  eta: string;
  startingPrice: number;
  maxSavingsBadge: string;
  heroImage: string;
  categories: FoodCategory[];
  highlightTag: string;
}

export interface CategoryPill {
  id: FoodCategory | 'All';
  label: string;
  image: string;
}

export interface HeroFeatureBanner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeText: string;
  couponCode?: string;
  actionLabel: string;
  theme: 'lime' | 'coral' | 'plum';
  filterCategory?: FoodCategory;
}

export interface CouponOffer {
  code: string;
  title: string;
  subtitle: string;
  minOrder: number;
  type: 'flat' | 'percent';
  value: number;
  maxDiscount?: number;
}

export const DELHI_LOCATIONS = [
  { id: 'Hauz Khas, New Delhi', zone: 'Phase 1 • Zero-Fee Live', eta: '18-24 mins' },
  { id: 'Rajouri Garden, West Delhi', zone: 'Founding Hub', eta: '15-22 mins' },
  { id: 'Khan Market, New Delhi', zone: 'Express Drop', eta: '20-26 mins' },
  { id: 'Saket, South Delhi', zone: 'Late Night Zone', eta: '22-28 mins' },
];

export const FEATURE_HERO_BANNERS: HeroFeatureBanner[] = [
  {
    id: 'zero-fee-truth',
    eyebrow: 'DELISHIO PROMISE • LIVE',
    title: '₹0 Platform Fee. Exact Menu Price.',
    subtitle: 'Dine-in prices locked — no 25% inflated menus or rain surge.',
    badgeText: 'SAVE UP TO 32%',
    couponCode: 'ZEROFEES',
    actionLabel: 'Apply ZEROFEES',
    theme: 'lime',
  },
  {
    id: 'boost-50',
    eyebrow: 'WELCOME PERK • EXTRA ₹50 OFF',
    title: 'Flat ₹50 Off Above ₹249',
    subtitle: 'Stack extra ₹50 off on top of ₹0 packaging & ₹0 platform fees.',
    badgeText: 'CODE: DELISHIO50',
    couponCode: 'DELISHIO50',
    actionLabel: 'Claim ₹50 Off',
    theme: 'coral',
  },
  {
    id: 'late-night-lock',
    eyebrow: 'NO PEAK SURGE • TILL 3 AM',
    title: '20% Off Late-Night Kitchens',
    subtitle: 'Zero surge pricing even at 2 AM across South & West Delhi.',
    badgeText: 'CODE: LATE30',
    couponCode: 'LATE30',
    actionLabel: 'Browse Late Night',
    theme: 'plum',
    filterCategory: 'Late Night',
  },
];

export const COUPON_OFFERS: CouponOffer[] = [
  {
    code: 'ZEROFEES',
    title: 'Flat ₹30 Extra Savings',
    subtitle: 'First-order boost above ₹149 with ₹0 platform fee',
    minOrder: 149,
    type: 'flat',
    value: 30,
  },
  {
    code: 'DELISHIO50',
    title: 'Flat ₹50 Off',
    subtitle: 'Valid on dine-in priced orders of ₹249 or more',
    minOrder: 249,
    type: 'flat',
    value: 50,
  },
  {
    code: 'BENTO20',
    title: '20% Off up to ₹80',
    subtitle: 'On burgers, bowls & biryani above ₹299',
    minOrder: 299,
    type: 'percent',
    value: 20,
    maxDiscount: 80,
  },
  {
    code: 'LATE30',
    title: 'Flat ₹40 Off',
    subtitle: 'Late-night & quick-bite favorites above ₹199',
    minOrder: 199,
    type: 'flat',
    value: 40,
  },
];

export const CATEGORY_PILLS: CategoryPill[] = [
  { id: 'All', label: 'All Picks', image: '/images/hero-poster.webp' },
  { id: 'Burgers', label: 'Burgers', image: '/images/smash-burger-hero.jpg' },
  { id: 'Biryani & Bowls', label: 'Biryani & Bowls', image: '/images/biryani-thumb.webp' },
  { id: 'Bakes & Melts', label: 'Bakes & Melts', image: '/images/buns-bakes.jpg' },
  { id: 'Fries & Tacos', label: 'Fries & Tacos', image: '/images/tandoori-bowl.jpg' },
  { id: 'Late Night', label: 'Late Night', image: '/images/late-night-bites.jpg' },
  { id: 'Desserts', label: 'Desserts', image: '/images/cocoa-dessert.jpg' },
];

export const RESTAURANTS: RestaurantInfo[] = [
  {
    id: 'smash-co',
    name: 'Smash & Co.',
    cuisine: 'Oklahoma Burgers • Loaded Fries',
    area: 'Hauz Khas Village',
    distance: '1.4 km',
    rating: '4.8',
    reviewsCount: '1.2k',
    eta: '18 mins',
    startingPrice: 149,
    maxSavingsBadge: '₹0 FEE • DIRECT',
    heroImage: '/images/smash-burger-hero.jpg',
    categories: ['Burgers', 'Fries & Tacos', 'Late Night'],
    highlightTag: 'Dine-In Exact Prices',
  },
  {
    id: 'buns-bakes',
    name: 'Buns & Bakes',
    cuisine: 'Artisan Sliders • Truffle Melts',
    area: 'Green Park Ext.',
    distance: '1.9 km',
    rating: '4.8',
    reviewsCount: '840',
    eta: '16 mins',
    startingPrice: 139,
    maxSavingsBadge: 'FRESH BAKED',
    heroImage: '/images/buns-bakes.jpg',
    categories: ['Bakes & Melts', 'Burgers'],
    highlightTag: '0% Packaging Markup',
  },
  {
    id: 'bombay-burger-co',
    name: 'Bombay Burger Co.',
    cuisine: 'Crispy Chicken • Street Sliders',
    area: 'Safdarjung Enclave',
    distance: '2.1 km',
    rating: '4.6',
    reviewsCount: '960',
    eta: '20 mins',
    startingPrice: 149,
    maxSavingsBadge: 'BEST VALUE',
    heroImage: '/images/bombay-burger.jpg',
    categories: ['Burgers', 'Fries & Tacos'],
    highlightTag: 'Avg. ₹62 Saved/Order',
  },
  {
    id: 'copper-clay',
    name: 'Copper & Clay',
    cuisine: 'Awadhi Dum Biryani • Charcoal Kebabs',
    area: 'Malviya Nagar',
    distance: '2.5 km',
    rating: '4.9',
    reviewsCount: '2.1k',
    eta: '24 mins',
    startingPrice: 229,
    maxSavingsBadge: 'CHEF SIGNATURE',
    heroImage: '/images/biryani-thumb.webp',
    categories: ['Biryani & Bowls'],
    highlightTag: 'No Clay-Pot Surcharge',
  },
  {
    id: 'midnight-skillet',
    name: 'Midnight Skillet',
    cuisine: 'Tandoori Tacos • Bowlskillet • Till 3 AM',
    area: 'Hauz Khas',
    distance: '1.2 km',
    rating: '4.9',
    reviewsCount: '690',
    eta: '15 mins',
    startingPrice: 149,
    maxSavingsBadge: 'NO 2AM SURGE',
    heroImage: '/images/tandoori-bowl.jpg',
    categories: ['Fries & Tacos', 'Biryani & Bowls', 'Late Night'],
    highlightTag: 'Open Till 3:00 AM',
  },
  {
    id: 'cocoa-crumb',
    name: 'Cocoa & Crumb',
    cuisine: 'Molten Brownies • Craft Gelato',
    area: 'Panchsheel Park',
    distance: '2.3 km',
    rating: '4.8',
    reviewsCount: '540',
    eta: '20 mins',
    startingPrice: 129,
    maxSavingsBadge: 'PURE CRAFT',
    heroImage: '/images/cocoa-dessert.jpg',
    categories: ['Desserts', 'Late Night'],
    highlightTag: 'Same Price as Cafe Counter',
  },
];

export const MARKETPLACE_MENU: DishItem[] = [
  // 1. Smash & Co.
  {
    id: 'smash-double-oklahoma',
    restaurantId: 'smash-co',
    restaurant: 'Smash & Co.',
    name: 'Double Oklahoma Smash Burger',
    rating: '4.8',
    prepTime: '18 mins',
    price: 189,
    legacyExtra: 68,
    image: '/images/smash-burger-hero.jpg',
    category: 'Burgers',
    menuGroup: 'Signatures',
    bestseller: true,
    description:
      'Two lacy seared smash patties with aged sharp cheddar, charred onions, and pickles on toasted potato brioche.',
    addons: [
      { id: 'extra-cheddar', label: 'Extra Aged Cheddar Slice', price: 30 },
      { id: 'truffle-mayo', label: 'Black Truffle Herb Mayo', price: 25 },
      { id: 'jalapenos', label: 'Crispy Pickled Jalapenos', price: 20 },
    ],
  },
  {
    id: 'smash-peri-paneer',
    restaurantId: 'smash-co',
    restaurant: 'Smash & Co.',
    name: 'Crispy Charred Paneer Smash',
    rating: '4.7',
    prepTime: '18 mins',
    price: 169,
    legacyExtra: 59,
    image: '/images/bombay-burger.jpg',
    category: 'Burgers',
    menuGroup: 'Signatures',
    isVeg: true,
    description:
      'Crushed peri-peri paneer steak seared on cast iron with smoky chipotle aioli and butter-toasted brioche.',
    addons: [
      { id: 'extra-cheddar', label: 'Double Cheddar Melt', price: 30 },
      { id: 'garlic-dip', label: 'Garlic Parmesan Dip', price: 20 },
    ],
  },
  {
    id: 'smash-animal-fries',
    restaurantId: 'smash-co',
    restaurant: 'Smash & Co.',
    name: 'Caramelized Onion Animal Fries',
    rating: '4.8',
    prepTime: '15 mins',
    price: 149,
    legacyExtra: 54,
    image: '/images/late-night-bites.jpg',
    category: 'Fries & Tacos',
    menuGroup: 'Combos & Sides',
    isVeg: true,
    description:
      'Crisp skin-on fries topped with house diner sauce, caramelized sweet onions, and melted aged cheddar.',
    addons: [
      { id: 'cheese-pour', label: 'Warm Jalapeno Cheese Pour', price: 35 },
    ],
  },

  // 2. Buns & Bakes
  {
    id: 'buns-truffle-melt',
    restaurantId: 'buns-bakes',
    restaurant: 'Buns & Bakes',
    name: 'Brioche Truffle Herb Melt',
    rating: '4.8',
    prepTime: '16 mins',
    price: 219,
    legacyExtra: 76,
    image: '/images/buns-bakes.jpg',
    category: 'Bakes & Melts',
    menuGroup: 'Signatures',
    isVeg: true,
    bestseller: true,
    description:
      'Warm butter-glazed artisan brioche buns stuffed with herbed mozzarella, roasted garlic butter, and caramelized shallots.',
    addons: [
      { id: 'garlic-dip', label: 'Roasted Garlic Aioli Tub', price: 25 },
      { id: 'extra-bun', label: 'Mini Garlic Brioche Knot', price: 45 },
    ],
  },
  {
    id: 'buns-pull-apart-sliders',
    restaurantId: 'buns-bakes',
    restaurant: 'Buns & Bakes',
    name: '3-Pc Garlic Herb Slider Box',
    rating: '4.9',
    prepTime: '16 mins',
    price: 249,
    legacyExtra: 84,
    image: '/images/buns-bakes.jpg',
    category: 'Bakes & Melts',
    menuGroup: 'Signatures',
    description:
      'Three mini toasted brioche sliders with smoky mushroom-cheddar or pepper chicken filling and herb butter brush.',
    addons: [{ id: 'truffle-butter', label: 'Whipped Truffle Butter', price: 35 }],
  },
  {
    id: 'buns-cinnamon-knot',
    restaurantId: 'buns-bakes',
    restaurant: 'Buns & Bakes',
    name: 'Brown Butter Swirl Brioche',
    rating: '4.7',
    prepTime: '14 mins',
    price: 139,
    legacyExtra: 45,
    image: '/images/cocoa-dessert.jpg',
    category: 'Desserts',
    menuGroup: 'Combos & Sides',
    isVeg: true,
    description: 'Flaky warm brioche knot glazed in salted vanilla bean caramel.',
    addons: [],
  },

  // 3. Bombay Burger Co.
  {
    id: 'bombay-crispy-chicken',
    restaurantId: 'bombay-burger-co',
    restaurant: 'Bombay Burger Co.',
    name: 'Spiced Masala Crunch Burger',
    rating: '4.6',
    prepTime: '20 mins',
    price: 169,
    legacyExtra: 62,
    image: '/images/bombay-burger.jpg',
    category: 'Burgers',
    menuGroup: 'Signatures',
    bestseller: true,
    description:
      'Buttermilk-brined crispy chicken fillet tossed in Tellicherry pepper glaze, crunchy mint slaw, and sesame bun.',
    addons: [
      { id: 'peri-fries', label: 'Peri-Peri Crinkle Fries', price: 65 },
      { id: 'mint-ranch', label: 'Mint-Coriander Ranch', price: 20 },
    ],
  },
  {
    id: 'bombay-thecha-smash',
    restaurantId: 'bombay-burger-co',
    restaurant: 'Bombay Burger Co.',
    name: 'Green Thecha Cheese Burger',
    rating: '4.7',
    prepTime: '19 mins',
    price: 179,
    legacyExtra: 64,
    image: '/images/smash-burger-hero.jpg',
    category: 'Burgers',
    menuGroup: 'Signatures',
    isVeg: true,
    description:
      'Char-grilled herb patty layered with roasted peanut green thecha, sharp cheddar, and pickled onions.',
    addons: [{ id: 'extra-thecha', label: 'Smoky Thecha Dip', price: 20 }],
  },
  {
    id: 'bombay-masala-fries',
    restaurantId: 'bombay-burger-co',
    restaurant: 'Bombay Burger Co.',
    name: 'Gunpowder Peri Crinkle Fries',
    rating: '4.6',
    prepTime: '15 mins',
    price: 149,
    legacyExtra: 49,
    image: '/images/late-night-bites.jpg',
    category: 'Fries & Tacos',
    menuGroup: 'Combos & Sides',
    isVeg: true,
    description: 'Double-fried crinkle potatoes dusted in curry-leaf gunpowder spice.',
    addons: [{ id: 'garlic-mayo', label: 'Whipped Garlic Mayo', price: 20 }],
  },

  // 4. Copper & Clay
  {
    id: 'awadhi-dum-biryani',
    restaurantId: 'copper-clay',
    restaurant: 'Copper & Clay',
    name: 'Awadhi Gosht Dum Biryani',
    rating: '4.9',
    prepTime: '24 mins',
    price: 329,
    legacyExtra: 98,
    image: '/images/biryani-thumb.webp',
    category: 'Biryani & Bowls',
    menuGroup: 'Signatures',
    bestseller: true,
    description:
      'Slow-sealed earthen pot saffron basmati rice layered with caramelized onions, mint, and signature Delhi spices. Served with burani raita.',
    addons: [
      { id: 'extra-raita', label: 'Extra Smoked Burani Raita', price: 30 },
      { id: 'mirchi-salan', label: 'Hyderabad Mirchi Ka Salan', price: 45 },
    ],
  },
  {
    id: 'subz-zafrani-biryani',
    restaurantId: 'copper-clay',
    restaurant: 'Copper & Clay',
    name: 'Subz Paneer Zafrani Biryani',
    rating: '4.8',
    prepTime: '22 mins',
    price: 259,
    legacyExtra: 82,
    image: '/images/biryani-thumb.webp',
    category: 'Biryani & Bowls',
    menuGroup: 'Signatures',
    isVeg: true,
    description:
      'Char-grilled paneer cubes baked under aged saffron basmati rice, rose water, and roasted cashews.',
    addons: [{ id: 'extra-raita', label: 'Smoked Garlic Burani Raita', price: 30 }],
  },
  {
    id: 'clay-charcoal-bowl',
    restaurantId: 'copper-clay',
    restaurant: 'Copper & Clay',
    name: 'Makhani Tikka Protein Bowl',
    rating: '4.8',
    prepTime: '20 mins',
    price: 229,
    legacyExtra: 72,
    image: '/images/tandoori-bowl.jpg',
    category: 'Biryani & Bowls',
    menuGroup: 'Combos & Sides',
    description:
      'Charcoal tikka chunks over herbed jeera rice, slow-simmered velvet makhani gravy, and crisp laccha onions.',
    addons: [{ id: 'butter-naan', label: 'Baby Garlic Naan (1 pc)', price: 45 }],
  },

  // 5. Midnight Skillet
  {
    id: 'tandoori-smash-tacos',
    restaurantId: 'midnight-skillet',
    restaurant: 'Midnight Skillet',
    name: 'Smoky Tandoori Smash Tacos',
    rating: '4.9',
    prepTime: '17 mins',
    price: 229,
    legacyExtra: 78,
    image: '/images/tandoori-bowl.jpg',
    category: 'Fries & Tacos',
    menuGroup: 'Signatures',
    bestseller: true,
    description:
      'Two charred flatbread tacos packed with smoky spiced fillings, avocado lime crema, pickled onions, and herbs.',
    addons: [
      { id: 'guac-scoop', label: 'Fresh Avocado Lime Mash', price: 50 },
      { id: 'hot-sauce', label: 'Bhoot Jolokia Drizzle', price: 20 },
    ],
  },
  {
    id: 'loaded-truffle-fries',
    restaurantId: 'midnight-skillet',
    restaurant: 'Midnight Skillet',
    name: 'Loaded Parmesan Truffle Fries',
    rating: '4.9',
    prepTime: '15 mins',
    price: 149,
    legacyExtra: 54,
    image: '/images/late-night-bites.jpg',
    category: 'Late Night',
    menuGroup: 'Combos & Sides',
    isVeg: true,
    description:
      'Shoestring fries tossed in rosemary sea salt, aged parmesan snow, and smoky chipotle crema. Zero 2 AM surge.',
    addons: [{ id: 'cheese-sauce', label: 'Warm Cheddar Pour', price: 35 }],
  },
  {
    id: 'midnight-chipotle-bowl',
    restaurantId: 'midnight-skillet',
    restaurant: 'Midnight Skillet',
    name: 'Fiery Peri-Peri Skillet Bowl',
    rating: '4.8',
    prepTime: '18 mins',
    price: 249,
    legacyExtra: 80,
    image: '/images/tandoori-bowl.jpg',
    category: 'Late Night',
    menuGroup: 'Signatures',
    description:
      'Charred Mexican-tandoori rice bowl topped with blistered corn, smoky beans, avocado crema, and crisp tortilla strips.',
    addons: [{ id: 'double-avocado', label: 'Extra Avocado Crema', price: 45 }],
  },

  // 6. Cocoa & Crumb
  {
    id: 'molten-fudge-gelato',
    restaurantId: 'cocoa-crumb',
    restaurant: 'Cocoa & Crumb',
    name: '70% Belgian Brownie & Gelato',
    rating: '4.9',
    prepTime: '18 mins',
    price: 179,
    legacyExtra: 64,
    image: '/images/cocoa-dessert.jpg',
    category: 'Desserts',
    menuGroup: 'Signatures',
    isVeg: true,
    bestseller: true,
    description:
      'Warm flourless 70% dark chocolate brownie crowned with Madagascar vanilla gelato and salted caramel drizzle.',
    addons: [
      { id: 'extra-fudge', label: 'Warm Dark Fudge Shot', price: 35 },
      { id: 'hazelnut-crunch', label: 'Roasted Hazelnut Praline', price: 30 },
    ],
  },
  {
    id: 'salted-caramel-tiramisu',
    restaurantId: 'cocoa-crumb',
    restaurant: 'Cocoa & Crumb',
    name: 'Espresso Mascarpone Tub',
    rating: '4.8',
    prepTime: '16 mins',
    price: 199,
    legacyExtra: 69,
    image: '/images/cocoa-dessert.jpg',
    category: 'Desserts',
    menuGroup: 'Signatures',
    isVeg: true,
    description:
      'Specialty Arabica espresso-soaked sponge layered with whipped mascarpone and Dutch cocoa.',
    addons: [],
  },
  {
    id: 'cold-brew-shake',
    restaurantId: 'cocoa-crumb',
    restaurant: 'Cocoa & Crumb',
    name: 'Dark Cocoa Brownie Shake',
    rating: '4.7',
    prepTime: '15 mins',
    price: 129,
    legacyExtra: 48,
    image: '/images/cocoa-dessert.jpg',
    category: 'Late Night',
    menuGroup: 'Add-ons',
    isVeg: true,
    description: 'Thick stone-ground dark chocolate shake blended with fudgy brownie chunks.',
    addons: [],
  },
];

export const HERO_FEATURED_DISH: DishItem = MARKETPLACE_MENU[0];
export const STACKED_PARTNERS: DishItem[] = [MARKETPLACE_MENU[3], MARKETPLACE_MENU[6]];
