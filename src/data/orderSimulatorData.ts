export type OrderStage = "order" | "confirm" | "accept" | "pick" | "deliver";

export interface LocationCoord {
  lat: number;
  lng: number;
  label: string;
  subLabel?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
  category: string;
}

export interface SimulationScenario {
  id: string;
  title: string;
  subtitle: string;
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    address: string;
    rating: number;
    coord: LocationCoord;
    phone: string;
  };
  customer: {
    id: string;
    name: string;
    address: string;
    notes: string;
    coord: LocationCoord;
    phone: string;
  };
  rider: {
    id: string;
    name: string;
    vehicle: string;
    plateNumber: string;
    rating: number;
    phone: string;
    initialCoord: LocationCoord;
  };
  items: OrderItem[];
  orderTotal: number;
  deliveryFee: number;
  riderToRestaurantWaypoints: [number, number][];
  restaurantToCustomerWaypoints: [number, number][];
}

// Birgunj real street coordinate waypoints for high-fidelity route tracking
export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: "birgunj-momo-express",
    title: "Lunch Rush: Adarshnagar Momo Express",
    subtitle:
      "High-frequency street food dispatch across Birgunj Commercial Sector",
    restaurant: {
      id: "rest-1",
      name: "Maitidevi Thakali & Steam Kitchen",
      cuisine: "Thakali & Newari Delicacies",
      address: "Maisthan Chowk, Ward 8, Birgunj",
      rating: 4.9,
      coord: {
        lat: 27.0162,
        lng: 84.8758,
        label: "Maitidevi Thakali Kitchen",
        subLabel: "Pickup Terminal #2 • Maisthan",
      },
      phone: "+977 98142-33410",
    },
    customer: {
      id: "cust-1",
      name: "Aayush Shrestha",
      address: "Adarshnagar Sector 3, Near City Clinic, Ward 10",
      notes: "Apartment 2B • Ring doorbell on arrival",
      coord: {
        lat: 27.0082,
        lng: 84.8845,
        label: "Aayush Shrestha (Customer)",
        subLabel: "Doorstep Drop-off • Adarshnagar",
      },
      phone: "+977 98012-77890",
    },
    rider: {
      id: "rider-1",
      name: "Bikash Thapa",
      vehicle: "TVS Ntorq 125 (Thermal Hot-Bag #04)",
      plateNumber: "Na 42 Pa 8812",
      rating: 4.95,
      phone: "+977 98450-66219",
      initialCoord: {
        lat: 27.0225,
        lng: 84.871,
        label: "Bikash Thapa (Rider)",
        subLabel: "Courier Hub • Powerhouse Corridor",
      },
    },
    items: [
      {
        id: "i1",
        name: "Steamed Chicken Momo (10 pcs)",
        qty: 2,
        price: 260,
        category: "Momo",
      },
      {
        id: "i2",
        name: "Crunchy Buff Kothey Momo",
        qty: 1,
        price: 280,
        category: "Momo",
      },
      {
        id: "i3",
        name: "Fresh Mint Lemonade (Chilled)",
        qty: 2,
        price: 120,
        category: "Beverage",
      },
    ],
    orderTotal: 1040,
    deliveryFee: 40,
    // Realistic street waypoints from Powerhouse -> Maisthan Kitchen
    riderToRestaurantWaypoints: [
      [27.0225, 84.871],
      [27.021, 84.8724],
      [27.0195, 84.8738],
      [27.0182, 84.8748],
      [27.017, 84.8753],
      [27.0162, 84.8758],
    ],
    // Street waypoints from Maisthan Kitchen -> Adarshnagar Customer
    restaurantToCustomerWaypoints: [
      [27.0162, 84.8758],
      [27.0152, 84.877],
      [27.014, 84.8785],
      [27.0125, 84.8802],
      [27.011, 84.8818],
      [27.0096, 84.8832],
      [27.0082, 84.8845],
    ],
  },
  {
    id: "birgunj-royal-biryani",
    title: "Dinner Feast: Himalayan Biryani & Kebabs",
    subtitle: "Cross-town priority transit from Ghantaghar to Ranighat Sector",
    restaurant: {
      id: "rest-2",
      name: "Royal Mughal Biryani & Tandoor Hub",
      cuisine: "Dum Biryani, Tikka & Kebabs",
      address: "Ghantaghar Junction, Ward 4, Birgunj",
      rating: 4.85,
      coord: {
        lat: 27.0192,
        lng: 84.881,
        label: "Royal Mughal Biryani Hub",
        subLabel: "KOT Dispatch Desk • Ghantaghar",
      },
      phone: "+977 98214-99812",
    },
    customer: {
      id: "cust-2",
      name: "Sunita Patel",
      address: "Ranighat Road, Near Green Park, Ward 14",
      notes: "Gate #3 • Contactless handover requested",
      coord: {
        lat: 27.0115,
        lng: 84.893,
        label: "Sunita Patel (Customer)",
        subLabel: "Green Park Villas • Ranighat",
      },
      phone: "+977 98112-44556",
    },
    rider: {
      id: "rider-2",
      name: "Rohan Chaudhary",
      vehicle: "Bajaj Pulsar 150 (Insulated Box #12)",
      plateNumber: "Pradesh 2-03-001 Pa 4519",
      rating: 4.92,
      phone: "+977 98453-22109",
      initialCoord: {
        lat: 27.026,
        lng: 84.878,
        label: "Rohan Chaudhary (Rider)",
        subLabel: "North Bypass Waypoint",
      },
    },
    items: [
      {
        id: "b1",
        name: "Hyderabadi Dum Mutton Biryani",
        qty: 1,
        price: 650,
        category: "Biryani",
      },
      {
        id: "b2",
        name: "Smoky Chicken Tikka (8 pcs)",
        qty: 1,
        price: 420,
        category: "Appetizer",
      },
      {
        id: "b3",
        name: "Garlic Butter Naan (2 pcs)",
        qty: 2,
        price: 90,
        category: "Breads",
      },
    ],
    orderTotal: 1250,
    deliveryFee: 50,
    riderToRestaurantWaypoints: [
      [27.026, 84.878],
      [27.0242, 84.879],
      [27.022, 84.88],
      [27.0205, 84.8806],
      [27.0192, 84.881],
    ],
    restaurantToCustomerWaypoints: [
      [27.0192, 84.881],
      [27.0175, 84.8835],
      [27.0158, 84.886],
      [27.0142, 84.8888],
      [27.0128, 84.891],
      [27.0115, 84.893],
    ],
  },
  {
    id: "kalaiya-pizza-hub",
    title: "Late Night: Kalaiya Gourmet Pizza & Wings",
    subtitle:
      "Twin-city express corridor delivery across Kalaiya Central District",
    restaurant: {
      id: "rest-3",
      name: "Crust & Craft Artisan Pizzeria",
      cuisine: "Woodfired Pizza & Crispy Wings",
      address: "Bharat Chowk, Kalaiya-1, Bara",
      rating: 4.88,
      coord: {
        lat: 27.0325,
        lng: 85.002,
        label: "Crust & Craft Pizzeria",
        subLabel: "Oven Counter #1 • Bharat Chowk",
      },
      phone: "+977 98040-55112",
    },
    customer: {
      id: "cust-3",
      name: "Dipendra Mahato",
      address: "Siddheshwor Road, Near Stadium, Kalaiya-4",
      notes: "Call on arrival for gate passcode",
      coord: {
        lat: 27.024,
        lng: 85.011,
        label: "Dipendra Mahato (Customer)",
        subLabel: "Stadium View Residency • Kalaiya",
      },
      phone: "+977 98198-88221",
    },
    rider: {
      id: "rider-3",
      name: "Manoj Yadav",
      vehicle: "Hero Splendor Plus (Toeato Express Bag)",
      plateNumber: "Ba 54 Pa 7120",
      rating: 4.97,
      phone: "+977 98650-11234",
      initialCoord: {
        lat: 27.038,
        lng: 84.996,
        label: "Manoj Yadav (Rider)",
        subLabel: "Kalaiya North Standby",
      },
    },
    items: [
      {
        id: "p1",
        name: 'Truffle Mushroom & Paneer 12"',
        qty: 1,
        price: 680,
        category: "Pizza",
      },
      {
        id: "p2",
        name: "Spicy Peri-Peri Wings (6 pcs)",
        qty: 1,
        price: 340,
        category: "Sides",
      },
      {
        id: "p3",
        name: "Belgian Chocolate Brownie",
        qty: 2,
        price: 160,
        category: "Dessert",
      },
    ],
    orderTotal: 1340,
    deliveryFee: 45,
    riderToRestaurantWaypoints: [
      [27.038, 84.996],
      [27.0362, 84.998],
      [27.0345, 85.0],
      [27.0325, 85.002],
    ],
    restaurantToCustomerWaypoints: [
      [27.0325, 85.002],
      [27.0305, 85.0045],
      [27.0282, 85.007],
      [27.026, 85.0092],
      [27.024, 85.011],
    ],
  },
];

export interface StageDetails {
  key: OrderStage;
  stepNumber: number;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
  color: string;
  textColor: string;
  bgLight: string;
  borderColor: string;
  systemAction: string;
  dinerView: string;
  kitchenView: string;
  riderView: string;
  progressPercent: number;
  iconName: string;
}

export const STAGES_CONFIG: Record<OrderStage, StageDetails> = {
  order: {
    key: "order",
    stepNumber: 1,
    label: "Order Placed",
    shortLabel: "1. Order",
    badge: "Checkout Verified",
    description:
      "Diner selects items on mobile app, payment authorized, payload transmitted to cloud queue.",
    color: "#fe3c5b",
    textColor: "text-[#fe3c5b]",
    bgLight: "bg-rose-50",
    borderColor: "border-rose-200",
    systemAction:
      "Order UUID generated, inventory locked, restaurant webhook triggered.",
    dinerView: "Order placed • Waiting for kitchen confirmation",
    kitchenView: "Incoming order alert ringing on KOT display",
    riderView: "Courier pool telemetry polling for nearest batch candidate",
    progressPercent: 15,
    iconName: "Smartphone",
  },
  confirm: {
    key: "confirm",
    stepNumber: 2,
    label: "Kitchen Confirmed",
    shortLabel: "2. Confirm",
    badge: "KOT Printing",
    description:
      "Restaurant kitchen accepts the order, KOT slip auto-prints, chef begins live preparation.",
    color: "#d97706",
    textColor: "text-amber-700",
    bgLight: "bg-amber-50",
    borderColor: "border-amber-200",
    systemAction:
      "KOT #491 assigned, prep timer set to 12 mins, dispatch candidate broadcast initiated.",
    dinerView: "Chef is cooking your fresh order! (Est: 14m)",
    kitchenView: "Ticket auto-printed • Chef prep in progress",
    riderView: "Nearest rider pinged with pickup coordinates and order payload",
    progressPercent: 35,
    iconName: "Flame",
  },
  accept: {
    key: "accept",
    stepNumber: 3,
    label: "Rider Accepted",
    shortLabel: "3. Accept",
    badge: "Rider En Route",
    description:
      "Courier accepts pickup task, GPS route calculated, navigation directs rider to restaurant.",
    color: "#2563eb",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    borderColor: "border-blue-200",
    systemAction:
      "Courier ID linked, real-time GPS telemetry socket opened at 1-second ping intervals.",
    dinerView: "Bikash Thapa is on the way to pick up your order",
    kitchenView: "Rider ETA: 3 mins to kitchen collection counter",
    riderView: "Navigation active to restaurant collection point",
    progressPercent: 55,
    iconName: "Bike",
  },
  pick: {
    key: "pick",
    stepNumber: 4,
    label: "Picked Up & In Transit",
    shortLabel: "4. Pick Up",
    badge: "Out For Delivery",
    description:
      "Rider collects sealed hot-pack, scans KOT barcode, hot-bag sealed, departs toward customer doorstep.",
    color: "#059669",
    textColor: "text-emerald-700",
    bgLight: "bg-emerald-50",
    borderColor: "border-emerald-200",
    systemAction:
      "Handover verified via barcode scan, doorstep ETA algorithm dynamically adjusting for traffic.",
    dinerView: "Your food is on the way! Watch live courier location on map",
    kitchenView: "Order departed • KOT marked completed in kitchen analytics",
    riderView: "En route to customer doorstep • OTP verification required",
    progressPercent: 80,
    iconName: "Navigation",
  },
  deliver: {
    key: "deliver",
    stepNumber: 5,
    label: "Delivered",
    shortLabel: "5. Deliver",
    badge: "Completed",
    description:
      "Rider reaches customer doorstep, delivers meal with contactless or OTP verification, order finalized.",
    color: "#10b981",
    textColor: "text-emerald-800",
    bgLight: "bg-emerald-100",
    borderColor: "border-emerald-300",
    systemAction:
      "Delivery completed, payout credited to rider wallet, ratings prompt pushed to diner.",
    dinerView:
      "Order delivered! Enjoy your delicious meal • Rate your experience",
    kitchenView: "Order successfully delivered • Revenue settled",
    riderView: "Delivery finalized • Ready for next dispatch order",
    progressPercent: 100,
    iconName: "CheckCircle2",
  },
};

export const ORDER_STAGES: OrderStage[] = [
  "order",
  "confirm",
  "accept",
  "pick",
  "deliver",
];
