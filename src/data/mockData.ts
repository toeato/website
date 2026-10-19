import { Restaurant, MenuItem, EcosystemNode, AdminRole } from "../types";

export const TOEATO_INFO = {
  name: "Toeato",
  company: "Toeato Pvt. Ltd.",
  headquarters: "Birgunj-10, Madhesh Province, Nepal",
  phone: "+977 9814245916",
  email: "toeato1@gmail.com",
  website: "https://toeato.com",
  customerWeb: "https://app.toeato.com",
  dashboard: "https://admin.toeato.com",
  privacyPolicy: "/privacy-policy",
  deleteAccount: "/delete_account",
  // googlePlay: ,
  // appStore: ,
  apps: {
    userAndroid:
      "https://play.google.com/store/apps/details?id=com.toeato.toeato",
    userIOS: "https://apps.apple.com/app/toeato-food-delivery/id123456789",
    restaurant:
      "https://play.google.com/store/apps/details?id=com.toeato.restaurant",
    delivery:
      "https://play.google.com/store/apps/details?id=com.toeato.delivery",
    admin: "https://play.google.com/store/apps/details?id=com.toeato.admin",
  },
  appPackage: "com.toeato.toeato",
  motto: "To Eat, Order Us",
  tagline: "To Eat, Order Us — Modern Food Delivery & Restaurant Platform",
  mission:
    "Build a trusted food delivery ecosystem where customers get fast service, restaurants grow their business, and delivery partners have steady earning opportunities.",
};

export const PLATFORM_STATS = {
  totalOrders: {
    count: 50000,
    label: "Total Orders",
    suffix: "+",
    subtext: "Fresh meals delivered doorstep with real-time dispatch",
    growth: "+42% YoY growth",
  },
  activeUsers: {
    count: 15000,
    label: "Active Users",
    suffix: "+",
    subtext: "Happy diners ordering across Android, iOS & Web",
    growth: "4.5+ ★ rating (500+ reviews)",
  },
  appRating: {
    score: "4.5+",
    reviewsCount: "500+",
    label: "Play & App Store Rating",
    subtext: "Rated 4.5+ stars with 500+ verified diner reviews",
    growth: "4.5+ ★ (500+ reviews)",
  },
  partnerRestaurants: {
    count: 150,
    label: "Verified Restaurants",
    suffix: "+",
    subtext: "Verified cloud kitchens, local hubs & casual dining",
    growth: "100% KOT accuracy",
  },
  citiesServed: {
    count: 2,
    label: "Cities Served",
    suffix: "",
    subtext: "Birgunj & Kalaiya (expanding across Madhesh Province)",
    growth: "Birgunj & Kalaiya",
  },
  activeRiders: {
    count: 20,
    label: "Active Couriers",
    suffix: "+",
    subtext: "Dedicated delivery partners with GPS telemetry",
    growth: "Prompt COD payouts",
  },
  avgDeliveryMinutes: {
    count: 21.4,
    label: "Avg Delivery ETA",
    suffix: " mins",
    subtext: "From wok confirmation to doorstep delivery handover",
    growth: "< 38s dispatch latency",
  },
};

export const SAMPLE_RESTAURANTS: Restaurant[] = [
  {
    id: "rest-1",
    name: "Himalayan Momo & Sekuwa Hub",
    cuisine: ["Nepali", "Tibetan", "Fast Food"],
    rating: 4.8,
    reviewsCount: 428,
    deliveryTimeMin: 20,
    deliveryTimeMax: 30,
    minOrder: 250,
    deliveryFee: 40,
    featuredDish: "Steamed Buff Jhol Momo",
    isVegFriendly: true,
    city: "Birgunj",
    address: "Ghantaghar Chowk, Birgunj-10",
    status: "open",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=200&auto=format&fit=crop&q=70&fm=webp",
  },
  {
    id: "rest-2",
    name: "The Royal Biryani Durbar",
    cuisine: ["Hyderabadi", "Mughlai", "Indian"],
    rating: 4.7,
    reviewsCount: 312,
    deliveryTimeMin: 25,
    deliveryTimeMax: 35,
    minOrder: 400,
    deliveryFee: 45,
    featuredDish: "Royal Chicken Dum Biryani",
    isVegFriendly: true,
    city: "Birgunj",
    address: "Adarshanagar, Birgunj",
    status: "open",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&auto=format&fit=crop&q=70&fm=webp",
  },
  {
    id: "rest-3",
    name: "Bistro 44 & Woodfired Oven",
    cuisine: ["Italian", "Continental", "Beverages"],
    rating: 4.9,
    reviewsCount: 194,
    deliveryTimeMin: 25,
    deliveryTimeMax: 40,
    minOrder: 500,
    deliveryFee: 50,
    featuredDish: "Neapolitan Margherita Pizza",
    isVegFriendly: true,
    city: "Birgunj",
    address: "Link Road, Birgunj",
    status: "open",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&auto=format&fit=crop&q=70&fm=webp",
  },
  {
    id: "rest-4",
    name: "Green Leaf Pure Veg Kitchen",
    cuisine: ["Healthy", "Vegetarian", "Thali"],
    rating: 4.6,
    reviewsCount: 280,
    deliveryTimeMin: 15,
    deliveryTimeMax: 25,
    minOrder: 200,
    deliveryFee: 35,
    featuredDish: "Deluxe Paneer Butter Masala Thali",
    isVegFriendly: true,
    city: "Birgunj",
    address: "Maisthan Chowk, Birgunj",
    status: "open",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=70&fm=webp",
  },
  {
    id: "rest-5",
    name: "Kalaiya Sekuwa & Tandoori Mahal",
    cuisine: ["Sekuwa", "Nepali", "Barbecue"],
    rating: 4.8,
    reviewsCount: 165,
    deliveryTimeMin: 20,
    deliveryTimeMax: 30,
    minOrder: 250,
    deliveryFee: 40,
    featuredDish: "Spicy Mutton Sekuwa & Chiura",
    isVegFriendly: false,
    city: "Kalaiya",
    address: "Bharat Chowk, Kalaiya-1, Bara",
    status: "open",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&auto=format&fit=crop&q=70&fm=webp",
  },
];

export const SAMPLE_MENU: MenuItem[] = [
  {
    id: "item-1",
    name: "Signature Steamed Buff Jhol Momo (10 pcs)",
    category: "Momo & Appetizers",
    price: 180,
    isVeg: false,
    description:
      "Fresh hand-folded momos submerged in hot, tangy roasted tomato-sesame jhol achar.",
    rating: 4.9,
    isPopular: true,
  },
  {
    id: "item-2",
    name: "Crispy Paneer Chilli Kothey Momo (10 pcs)",
    category: "Momo & Appetizers",
    price: 210,
    isVeg: true,
    description:
      "Pan-fried cottage cheese momos tossed in wok garlic, bell peppers, and scallions.",
    rating: 4.8,
    isPopular: true,
  },
  {
    id: "item-3",
    name: "Royal Chicken Dum Biryani with Mirchi Salan",
    category: "Main Course",
    price: 360,
    isVeg: false,
    description:
      "Fragrant aged basmati rice layered with marinated tender chicken cuts and saffron.",
    rating: 4.9,
    isPopular: true,
  },
  {
    id: "item-4",
    name: "Woodfired Truffle Mushroom Pizza (11 inch)",
    category: "Pizzas",
    price: 490,
    isVeg: true,
    description:
      "Slow-fermented sourdough crust topped with wild shiitake, fior di latte, and truffle oil.",
    rating: 4.7,
  },
  {
    id: "item-5",
    name: "Special Masala Milk Tea (Clay Pot Kulhad)",
    category: "Beverages",
    price: 60,
    isVeg: true,
    description:
      "Slow-simmered Ilam orthodox tea infused with fresh cardamom, cloves, and ginger.",
    rating: 4.8,
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "customer",
    label: "1. Customer Discovery",
    subtitle: "Mobile App & Web Storefront",
    description:
      "Diners explore nearby verified kitchens, filter dietary preferences (Veg/Non-veg), customize dishes, and review transparent delivery ETAs.",
    role: "Customer",
    icon: "Smartphone",
    details: [
      "Live GPS geolocation radius",
      "Veg / Non-veg culinary filtering",
      "Saved multi-address book",
      "Instant checkout via COD & digital pay",
    ],
    metric: "< 2.4s search latency",
  },
  {
    id: "restaurant",
    label: "2. Kitchen Order Ticket (KOT)",
    subtitle: "Partner Portal & Tablet Dispatch",
    description:
      "The kitchen receives instant acoustic alerts, reviews item modifications, and confirms preparation time (15–30 mins).",
    role: "Restaurant",
    icon: "Store",
    details: [
      "One-touch order acceptance",
      "Real-time item 86/out-of-stock toggle",
      "Kitchen preparation timer sync",
      "Direct merchant support hotline",
    ],
    metric: "98.6% confirmation rate",
  },
  {
    id: "payment",
    label: "3. Secure Payment Gateway",
    subtitle: "Automated Escrow & Ledger",
    description:
      "Robust transaction verification supporting Cash on Delivery (COD), dynamic digital vouchers, and instant commission deduction.",
    role: "Platform",
    icon: "CreditCard",
    details: [
      "Cash on Delivery reconciliations",
      "Custom promotional voucher codes",
      "Automated merchant fee netting",
      "Tamper-proof financial ledger",
    ],
    metric: "100% audit logging",
  },
  {
    id: "dispatch",
    label: "4. Intelligent Rider Dispatch",
    subtitle: "Proximity & Workload Allocation",
    description:
      "Algorithms calculate optimal rider availability based on kitchen prep progress, street traffic, and pickup coordinates.",
    role: "Rider",
    icon: "Zap",
    details: [
      "Predictive prep-completion dispatch",
      "Battery-efficient background GPS tracking",
      "Rider proximity grouping",
      "Automated backup rider fallback",
    ],
    metric: "< 45s assignment speed",
  },
  {
    id: "tracking",
    label: "5. Real-Time Telemetry",
    subtitle: "Live Map & Status Milestones",
    description:
      "End-to-end milestone sync: Order Placed → Restaurant Confirmed → Rider Accepted → Order Picked Up → Delivered.",
    role: "Platform",
    icon: "Navigation",
    details: [
      "Real-time scooter vector animation",
      "Turn-by-turn routing instructions",
      "Direct masked caller bridge",
      "Push notification alerts at each stage",
    ],
    metric: "Sub-second SSE telemetry",
  },
  {
    id: "settlement",
    label: "6. Settlement & Payouts",
    subtitle: "SalaryPayments & Merchant Payouts",
    description:
      "Automated bi-weekly/monthly merchant remittances and rider salary disbursements with full earnings transparency.",
    role: "Admin",
    icon: "Banknote",
    details: [
      "Rider monthly salary & distance fee logs",
      "Restaurant net sales statement exports",
      "Deduction and TDS tax summaries",
      "Automated bank clearing files",
    ],
    metric: "Zero remittance delay",
  },
  {
    id: "analytics",
    label: "7. BI Analytics & Expansion",
    subtitle: "Central Operations Control",
    description:
      "Operations managers monitor hourly order volumes, kitchen bottlenecks, rider idle times, and city-wide performance.",
    role: "Admin",
    icon: "BarChart3",
    details: [
      "Hourly order volume curve analysis",
      "Cuisine demand vs supply heatmap",
      "Customer retention and repeat cohorts",
      "Delivery partner safety & scorecards",
    ],
    metric: "Real-time data warehouse",
  },
];

export const ADMIN_ROLES: AdminRole[] = [
  {
    key: "super_admin",
    label: "Super Admin",
    color: "#fe3c5b",
    permissions: [
      "Full platform control",
      "System credentials & DB",
      "Financial payouts release",
      "Global city configuration",
    ],
    description:
      "Complete administrative authority over multi-city infrastructure, platform configs, and executive audit trails.",
  },
  {
    key: "operations_admin",
    label: "Operations Admin",
    color: "#1e88e5",
    permissions: [
      "Live order monitor",
      "Manual dispatch override",
      "Rider duty scheduling",
      "City-wide queue balancing",
    ],
    description:
      "Oversees daily dispatch SLAs, resolves delivery bottlenecks, and coordinates peak-hour logistical readiness.",
  },
  {
    key: "restaurant_manager",
    label: "Restaurant Manager",
    color: "#43a047",
    permissions: [
      "Merchant onboarding",
      "Menu catalog approvals",
      "Opening hours audits",
      "Quality & hygiene rating review",
    ],
    description:
      "Partners directly with restaurant owners to optimize menus, expand offerings, and verify operational compliance.",
  },
  {
    key: "finance_admin",
    label: "Finance & Payouts Admin",
    color: "#fb8c00",
    permissions: [
      "Salary payments approval",
      "Restaurant settlements",
      "COD reconciliation",
      "Commission reports",
    ],
    description:
      "Audits daily cash-on-delivery flows, schedules rider payouts, and processes merchant bank transfers.",
  },
  {
    key: "support_admin",
    label: "Customer & Rider Support",
    color: "#8b5cf6",
    permissions: [
      "Ticket triage",
      "Order cancellation handling",
      "Address updates",
      "Refund authorization",
    ],
    description:
      "Provides rapid assistance to customers and riders during active deliveries, ensuring high satisfaction.",
  },
];

export const HOURLY_STATS = [
  { hour: "10 AM", orders: 120, label: "Early Cravings" },
  { hour: "11 AM", orders: 260, label: "Pre-Lunch" },
  { hour: "12 PM", orders: 680, label: "Peak Lunch Rush" },
  { hour: "1 PM", orders: 840, label: "Heavy Lunch" },
  { hour: "2 PM", orders: 490, label: "Post-Lunch" },
  { hour: "3 PM", orders: 210, label: "Tea & Snacks" },
  { hour: "4 PM", orders: 350, label: "Evening Snacks" },
  { hour: "5 PM", orders: 480, label: "Momo Hour" },
  { hour: "6 PM", orders: 620, label: "Pre-Dinner" },
  { hour: "7 PM", orders: 940, label: "Peak Dinner" },
  { hour: "8 PM", orders: 1080, label: "Super Peak" },
  { hour: "9 PM", orders: 750, label: "Late Dinner" },
  { hour: "10 PM", orders: 320, label: "Night Owl" },
];
