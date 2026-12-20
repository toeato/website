import { PLATFORM_STATS } from "./mockData";
import { CONTACT_INFO } from "../config/contactInfo";

export interface KnowledgeTopic {
  id: string;
  label: string;
  iconName: string;
  question: string;
  badge: string;
  summary: string;
  answer: string;
  action?: {
    text: string;
    link: string;
    isExternal?: boolean;
  };
  keywords: string[];
}

export const TOEATO_KNOWLEDGE_BASE: KnowledgeTopic[] = [
  {
    id: "intro",
    label: "Introduction & Mission",
    iconName: "Sparkles",
    question: "What is Toeato and what is its mission in Nepal?",
    badge: "Overview",
    summary:
      "Nepal’s premier food delivery platform and restaurant software ecosystem.",
    answer: `**${CONTACT_INFO.name}** is Nepal’s premier unified food delivery software and restaurant management platform, founded and headquartered in **${CONTACT_INFO.headquarters}**.

### Key Highlights:
• **Mission**: Build an ultra-reliable culinary network where hungry diners receive hot meals in an average of **${PLATFORM_STATS.avgDeliveryMinutes.count} minutes**, restaurants expand with modern kitchen tech, and couriers earn steady, fair weekly wages.
• **Scale**: Over **${PLATFORM_STATS.totalOrders.count.toLocaleString()}+** completed orders, **${PLATFORM_STATS.activeUsers.count.toLocaleString()}+** active users, and **${PLATFORM_STATS.partnerRestaurants.count}+** verified restaurants.
• **Cities**: Currently live in **2 cities** and expanding rapidly across Nepal.
• **Core Innovation**: Seamless integration between customer mobile apps, commercial kitchen order ticketing (KOT) tablets, algorithmic street dispatch, and an executive administration console.`,
    action: {
      text: "Read Our Story",
      link: "/about",
    },
    keywords: [
      "about",
      "intro",
      "what is toeato",
      "overview",
      "mission",
      "story",
      "history",
      "nepal",
      "birgunj",
    ],
  },
  {
    id: "team",
    label: "Leadership & Team",
    iconName: "Users",
    question: "Who is the team and leadership behind Toeato?",
    badge: "People & Culture",
    summary:
      "Passionate engineers, logistics operators, and culinary specialists based in Birgunj.",
    answer: `${CONTACT_INFO.name} is operated by **${CONTACT_INFO.company}** with our main operational hub located in **${CONTACT_INFO.address.locality}, ${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}**.

### The Team Behind Toeato:
• **Executive Leadership**: Visionary founders dedicated to modernizing Nepal's culinary culture and building home-grown tech solutions for emerging cities.
• **Product & Engineering Team**: Dedicated mobile & systems architects engineering our Flutter iOS/Android apps, ultra-low latency (<450ms) KOT hardware synchronization, and geospatial proximity routing algorithms.
• **Logistics & Fleet Operations**: Local field managers overseeing courier onboarding, vehicle bluebook verifications, thermal gear provisioning, and weekly payouts.
• **Merchant Success & Culinary Specialists**: Onboarding managers who provide **free physical menu card digitization** and photo cataloging for family-run eateries and cloud kitchens.
• **24/7 Customer Happiness Desk**: A local bilingual support team assisting diners, couriers, and chefs in English, Nepali, and Bhojpuri.`,
    action: {
      text: "View About Page",
      link: "/about",
    },
    keywords: [
      "team",
      "founder",
      "ceo",
      "leadership",
      "who made",
      "creators",
      "staff",
      "employees",
      "company",
      "pvt ltd",
    ],
  },
  {
    id: "customer-app",
    label: "Customer App & Web",
    iconName: "Smartphone",
    question: "What features does the Toeato Customer App & Web offer?",
    badge: "Consumer Experience",
    summary:
      "Instant ordering with live GPS tracking, web portal (app.toeato.com), and multiple payment options.",
    answer: `The **Toeato Customer App & Web** is fully available on **Android (Google Play), iOS (App Store)**, as well as direct web ordering at **app.toeato.com**.

### App & Web Features:
• **Web Ordering (app.toeato.com)**: Access menus and order straight from your web browser without downloading an app.
• **Top-Rated Community**: 4.5+ ★ rating on both Google Play Store & Apple App Store with over 500+ verified customer reviews.
• **Second-by-Second GPS Telemetry**: Watch your delivery courier navigate local alleys with real-time map tracking and live ETA updates.
• **Bilingual Interface**: Seamlessly switch between Nepali and English.
• **Dietary & Lifestyle Tags**: Filter specifically for 100% Pure Vegetarian (Shuddha Shakahari), Halal-certified meat, vegan, or spice tolerance.
• **Flexible Payment Options**: Cash on Delivery (COD), eSewa, Khalti, ConnectIPS, Fonepay, and international/domestic bank cards.
• **Zero-Flicker Performance**: Engineered for rapid loading on mobile and desktop devices across Nepal.`,
    action: {
      text: "Order on Web (app.toeato.com)",
      link: CONTACT_INFO.customerWeb,
      isExternal: true,
    },
    keywords: [
      "customer",
      "app",
      "web",
      "app.toeato.com",
      "android",
      "ios",
      "download",
      "order food",
      "tracking",
      "esewa",
      "khalti",
      "cod",
      "payment",
    ],
  },
  {
    id: "kitchen-kot",
    label: "Kitchen Order Ticketing (KOT)",
    iconName: "Store",
    question:
      "How does the Kitchen Order Ticketing (KOT) system work for restaurants?",
    badge: "Merchant Suite",
    summary:
      "High-volume acoustic chimes and digital prep management for chefs.",
    answer: `Toeato replaces lost handwritten kitchen chits with our **purpose-built Kitchen Order Ticketing (KOT) tablet suite**.

### KOT Highlights:
• **Acoustic Chime Alarms**: High-decibel audible chimes alert busy chefs immediately when a new takeaway or dine-in order arrives.
• **One-Tap Prep Dials**: Cooks select preparation time (15m, 20m, 35m), which feeds directly into courier dispatch so riders arrive *exactly* as food leaves the wok.
• **Instant 86 / Sold-Out Toggle**: Pause any dish in real time if ingredients run out to prevent customer cancellations.
• **Hardware Compatibility**: Runs seamlessly on Android tablets, budget phones, thermal receipt printers, or web browsers.
• **Sub-Second Sync Latency**: Average order synchronization latency is **under 450ms**!`,
    action: {
      text: "Explore KOT Technology",
      link: "/product#kot",
    },
    keywords: [
      "kot",
      "kitchen",
      "order ticketing",
      "merchant",
      "tablet",
      "chimes",
      "hardware",
      "prep time",
      "restaurant system",
    ],
  },
  {
    id: "courier-fleet",
    label: "Courier Logistics & Riders",
    iconName: "Bike",
    question: "How does Toeato dispatch delivery couriers and handle payouts?",
    badge: "Logistics Fleet",
    summary:
      "Algorithmic proximity dispatch with 100% tipping pass-through and weekly settlements.",
    answer: `Toeato’s logistics network powers over **20+ active delivery couriers** across 2 active cities.

### Courier Advantages:
• **Algorithmic Proximity Routing**: Couriers receive dispatch alerts based on live street proximity and kitchen stove readiness, eliminating cold food wait time.
• **Transparent Earnings**: Base trip allowance + per-kilometer distance pay + **100% of customer tips** passed through with zero company commission cuts.
• **Prompt Weekly Settlements**: Payouts deposited weekly to your **eSewa ID, Khalti ID**, or commercial bank account.
• **Safety & Gear Package**: Approved couriers receive a heavy-duty insulated thermal backpack, high-visibility vest, and phone handlebar mount.
• **Flexible Hours**: Choose between full-time, peak lunch rushes (11:30 AM – 2:30 PM), or evening dinner shifts.`,
    action: {
      text: "Become a Delivery Partner",
      link: "/register?role=rider",
    },
    keywords: [
      "rider",
      "courier",
      "delivery partner",
      "driver",
      "earnings",
      "dispatch",
      "payout",
      "esewa",
      "salary",
      "bike",
    ],
  },
  {
    id: "admin-portal",
    label: "Admin Governance & Telemetry",
    iconName: "LayoutDashboard",
    question: "What is the Toeato Admin Dashboard & Governance Console?",
    badge: "Central Console",
    summary:
      "Multi-role administrative console with cash reconciliation and telemetry.",
    answer: `The **Toeato Operations & Admin Console** gives platform managers 360-degree oversight over city operations.

    ### Console Features:
    • **Granular RBAC**: Role-based access control with discrete roles for Super Admin, Finance, Dispatch, and Support.
    • **Cash-on-Delivery (COD) Reconciliation**: Real-time safety thresholds and balance settlement for courier cash collection.
    • **Automated Bank Settlement**: Generate ACH / ConnectIPS deposit manifests for 150+ verified restaurants in minutes.
    • **Live Heatmap Telemetry**: Visualizes high-density ordering clusters, rush-hour bottlenecks, and active courier positions.
    • **99.98% System Uptime**: High-availability architecture with automated audit logging.`,
    keywords: [
      "admin",
      "dashboard",
      "governance",
      "rbac",
      "finance",
      "telemetry",
      "console",
      "analytics",
      "settlement",
    ],
  },
  {
    id: "registration-rider",
    label: "How to Register as Rider",
    iconName: "FileCheck",
    question:
      "How do I register as a Toeato Delivery Rider and what are the requirements?",
    badge: "Rider Signup",
    summary:
      "Fast 3-step registration with fast 48-hour onboarding verification.",
    answer: `Joining Toeato as a delivery courier is quick, free, and completely online!

### Eligibility Requirements:
1. **Age**: Minimum 18 years old.
2. **License**: Valid Nepali Driving License (Category A for motorcycle / scooter).
3. **Vehicle**: Registered two-wheeler with updated Bluebook tax token.
4. **Phone**: Android smartphone with GPS capabilities.
5. **Citizenship**: Valid Nepali Citizenship (Nagarikta) or National ID (NID).

### How to Apply:
• Step 1: Visit our dedicated partner registration portal at **/register?role=rider**.
• Step 2: Fill in your personal details, vehicle plate number, license number, and payout account (eSewa, Khalti, or Bank).
• Step 3: Our onboarding team will call you within 48 hours for document verification and thermal backpack handover.`,
    action: {
      text: "Start Rider Registration",
      link: "/register?role=rider",
    },
    keywords: [
      "rider registration",
      "apply as rider",
      "delivery job",
      "join courier",
      "requirements",
      "bluebook",
      "license",
      "driver signup",
    ],
  },
  {
    id: "registration-restaurant",
    label: "How to Register a Restaurant",
    iconName: "Building2",
    question:
      "How do I register my restaurant on Toeato and what does it cost?",
    badge: "Merchant Signup",
    summary:
      "100% Free onboarding with complimentary menu digitization and zero setup fee.",
    answer: `Listing your restaurant, cafe, or cloud kitchen on Toeato is **100% free with 0 NPR signup or listing charges**!

### Merchant Benefits:
• **Zero Listing Fee**: Onboard with 0 setup charges.
• **Free Physical Menu Digitization**: Send us a photo of your paper menu; our team converts it into high-resolution online dish items.
• **Weekly Bank Payouts**: Automated deposits to any Nepali commercial bank (Nabil, Global IME, NIC Asia, etc.).
• **KOT Tablet Setup**: Simple setup on any budget phone, tablet, or PC.

### Requirements:
1. Registered PAN or VAT Certificate number.
2. Commercial bank account under the business or proprietor's name.
3. Outlet address in Birgunj or covered service zones.

### How to Apply:
Visit **/register?role=restaurant** and complete the simple 3-step wizard in under 3 minutes!`,
    action: {
      text: "Register Your Restaurant",
      link: "/register?role=restaurant",
    },
    keywords: [
      "restaurant registration",
      "onboard kitchen",
      "list restaurant",
      "merchant signup",
      "cost",
      "commission",
      "menu digitization",
      "pan vat",
    ],
  },
  {
    id: "app-ratings",
    label: "App Store & Play Store Ratings",
    iconName: "Star",
    question: "What is Toeato’s rating on Google Play and Apple App Store?",
    badge: "4.5+ ★ Rated",
    summary: "4.5+ star rating with over 500+ verified customer reviews.",
    answer: `The **Toeato Customer App** holds a **4.5+ ★ rating** across both the **Google Play Store and Apple App Store**, supported by more than **500+ verified customer reviews**.

### Community Highlights:
• **High Diner Satisfaction**: Commended for fast doorstep delivery, accurate order assembly, and hot food handovers.
• **Real-Time GPS Reliability**: Diners value transparent live rider coordinates and precise arrival countdowns.
• **Dietary Transparency**: 100% verified pure veg green-dot separation and hygienic kitchen scores.
• **Seamless Payouts**: 0% hassle Cash on Delivery (COD), eSewa, and Khalti options.`,
    action: {
      text: "Download Customer App",
      link: CONTACT_INFO.apps.userAndroid,
      isExternal: true,
    },
    keywords: [
      "rating",
      "ratings",
      "reviews",
      "review",
      "play store",
      "app store",
      "stars",
      "feedback",
      "score",
      "500+ reviews",
      "4.5",
    ],
  },
  {
    id: "contact-support",
    label: "Contact & Hub Location",
    iconName: "Headphones",
    question: "How can I contact Toeato or visit your operational office?",
    badge: "Contact Info",
    summary: `Direct phone, email, and headquarters address in ${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}.`,
    answer: `Our partner support and customer happiness team is based at our headquarters in ${CONTACT_INFO.address.city}:

### Contact Details:
• **Physical Address**: ${CONTACT_INFO.name} Operational Hub, ${CONTACT_INFO.address.full}
• **Phone Support**: **${CONTACT_INFO.phone}**
• **Email**: **${CONTACT_INFO.email}**
• **Website**: ${CONTACT_INFO.website}
• **Operational Hours**: ${CONTACT_INFO.supportHoursFull}
• **Social & App**: Find "${CONTACT_INFO.name}" on the Google Play Store or message us directly via WhatsApp/phone!`,
    action: {
      text: "Visit Contact Page",
      link: "/contact",
    },
    keywords: [
      "contact",
      "phone",
      "email",
      "office",
      "location",
      "address",
      "support",
      "help",
      "whatsapp",
      "call",
    ],
  },
  {
    id: "privacy",
    label: "Privacy & Data Safety",
    iconName: "ShieldCheck",
    question: "What is Toeato's privacy policy and data safety commitment?",
    badge: "Legal",
    summary:
      "Toeato does not collect or share personal user data, and all communications are encrypted.",
    answer: `### Toeato Privacy & Data Safety Commitments 🛡️\n\n• **No Personal Data Collected**: We do not collect personal data from users through the app.\n• **No Third-Party Sharing**: We do not sell or share user data with third parties.\n• **Encrypted in Transit**: All communications between the app and our services use TLS 1.3 / HTTPS encryption.\n• **Account Deletion**: Users can request account and associated data deletion at any time.\n• **Google Play Compliance**: Fully compliant with the Google Play Families Policy.\n\nRead our comprehensive legal policy at **/privacy-policy**!`,
    action: {
      text: "View Privacy Policy",
      link: "/privacy-policy",
    },
    keywords: [
      "privacy",
      "policy",
      "data safety",
      "security",
      "encryption",
      "tracking",
      "terms",
      "legal",
    ],
  },
  {
    id: "delete-account",
    label: "Account Deletion",
    iconName: "Trash2",
    question: "How do I request account deletion on Toeato?",
    badge: "Account",
    summary:
      "Submit an account deletion request for your Toeato user account and associated data.",
    answer: `### Requesting ${CONTACT_INFO.name} Account Deletion 🗑️\n\nUsers can request permanent deletion of their ${CONTACT_INFO.name} account and associated records in accordance with our data-safety commitments.\n\n• **Submit Online Form**: Complete the request at **${CONTACT_INFO.deleteAccount}** with your registered Name, Mobile Number, and Email.\n• **Verification**: Our support team will verify your identity before processing.\n• **Permanent Action**: Account deletion is permanent once completed.\n• **Support Desk**: You can also email us directly at **${CONTACT_INFO.email}** or call **${CONTACT_INFO.phone}**.`,
    action: {
      text: "Open Deletion Form",
      link: "/delete_account",
    },
    keywords: [
      "delete account",
      "remove account",
      "delete data",
      "close account",
      "delete my profile",
      "cancel account",
      "erasure",
    ],
  },
];

// Smart topic suggestions for quick chips
export const STARTER_PROMPTS = [
  "What is Toeato & how does it work?",
  "What is your app rating & reviews?",
  "Who is the team & leadership?",
  "How do I register as a delivery rider?",
  "How can I onboard my restaurant?",
  "How does Kitchen Order Ticketing (KOT) work?",
  "Which cities are you operating in?",
  "Tell me about the Admin Dashboard",
  "What are your contact details?",
];

// Fallback search engine that matches questions to knowledge base
export function matchKnowledge(query: string): KnowledgeTopic | null {
  const clean = query.toLowerCase().trim();

  // Exact or keyword match
  let bestMatch: { topic: KnowledgeTopic; score: number } | null = null;

  for (const topic of TOEATO_KNOWLEDGE_BASE) {
    let score = 0;

    if (clean.includes(topic.id)) score += 10;
    if (clean.includes(topic.label.toLowerCase())) score += 8;

    for (const kw of topic.keywords) {
      if (clean.includes(kw)) {
        score += kw.length > 5 ? 5 : 3;
      }
    }

    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { topic, score };
    }
  }

  return bestMatch ? bestMatch.topic : null;
}
