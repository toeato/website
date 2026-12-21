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
      "An online food delivery platform connecting diners, restaurants, and riders in Nepal.",
    answer: `**${CONTACT_INFO.name}** is an online food delivery platform founded and headquartered in **${CONTACT_INFO.headquarters}**.

### Key Highlights:
• **Mission**: Connect diners with nearby restaurants for reliable doorstep delivery and offer fair terms for restaurants and riders.
• **Scale**: Over **${PLATFORM_STATS.totalOrders.count.toLocaleString()}+** completed orders, **${PLATFORM_STATS.activeUsers.count.toLocaleString()}+** active users, and **${PLATFORM_STATS.partnerRestaurants.count}+** partner restaurants.
• **Cities**: Currently serving **2 active cities** in Nepal.
• **Easy Access**: Order online through Android, iOS, or web at **app.toeato.com**.`,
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
    question: "Who is the team behind Toeato?",
    badge: "People",
    summary:
      "Operations, support, and product teams based in Nepal.",
    answer: `${CONTACT_INFO.name} is operated by **${CONTACT_INFO.company}** with our main office in **${CONTACT_INFO.address.locality}, ${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}**.

### Our Teams:
• **Leadership & Operations**: Dedicated to building dependable online food delivery across Nepal.
• **Product & Engineering**: Building simple, reliable Android, iOS, and web experiences for diners, restaurants, and riders.
• **Rider Operations**: Handling courier onboarding, verification, thermal delivery gear, and weekly payouts.
• **Restaurant Onboarding**: Helping partner restaurants list online with free menu setup assistance.
• **Customer Support**: Direct support available in English, Nepali, and Bhojpuri.`,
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
    badge: "Ordering",
    summary:
      "Order food on Android, iOS, or web (app.toeato.com) with Cash on Delivery and digital wallets.",
    answer: `The **Toeato Customer App & Web** is available on **Android (Google Play), iOS (App Store)**, and directly in your browser at **app.toeato.com**.

### Features:
• **Web Ordering (app.toeato.com)**: Browse menus and order directly from your browser with no download required.
• **Community Rating**: 4.5+ ★ rating across Google Play and Apple App Store with 500+ reviews.
• **Bilingual Experience**: Switch easily between English and Nepali.
• **Dietary Filters**: Find pure vegetarian and regional cuisine options quickly.
• **Flexible Payments**: Cash on Delivery (COD), eSewa, Khalti, ConnectIPS, and Fonepay.`,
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
    id: "restaurant-orders",
    label: "Managing Restaurant Orders",
    iconName: "Store",
    question: "How do restaurants receive and manage orders on Toeato?",
    badge: "For Restaurants",
    summary:
      "Simple incoming order management on any Android phone, tablet, or web browser.",
    answer: `Restaurant partners manage incoming orders easily using any **standard Android smartphone, tablet, or web browser**.

### Highlights:
• **Clear Order Notifications**: Receive and accept orders right from your screen.
• **Preparation Time Updates**: Share estimated prep times so riders pick up food on schedule.
• **Item Availability**: Pause any sold-out dish anytime directly from the app.
• **Weekly Payouts**: Receive clear sales summaries and regular bank deposits.`,
    action: {
      text: "Register Your Restaurant",
      link: "/register?role=restaurant",
    },
    keywords: [
      "kitchen",
      "orders",
      "merchant",
      "tablet",
      "prep time",
      "restaurant system",
      "menu",
    ],
  },
  {
    id: "courier-fleet",
    label: "Delivery Riders & Payouts",
    iconName: "Bike",
    question: "How do delivery riders earn and get paid?",
    badge: "For Riders",
    summary:
      "Flexible hours, transparent trip pay, 100% tips, and weekly payouts.",
    answer: `Toeato works with **20+ active delivery riders** across 2 active cities.

### Rider Benefits:
• **Clear Earnings**: Base trip pay + per-kilometer distance pay + **100% of customer tips**.
• **Weekly Payouts**: Deposits sent weekly to your **eSewa, Khalti**, or bank account.
• **Delivery Gear**: Approved riders receive an insulated thermal bag, high-visibility vest, and phone mount.
• **Flexible Shifts**: Ride full-time or during peak lunch and dinner hours.`,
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
      "payout",
      "esewa",
      "salary",
      "bike",
    ],
  },
  {
    id: "registration-rider",
    label: "How to Register as Rider",
    iconName: "FileCheck",
    question:
      "How do I register as a Toeato Delivery Rider and what are the requirements?",
    badge: "Rider Signup",
    summary: "Simple online registration with quick verification.",
    answer: `Joining Toeato as a delivery rider is free and completely online.

### Requirements:
1. **Age**: Minimum 18 years old.
2. **License**: Valid Nepali Driving License for a motorcycle or scooter.
3. **Vehicle**: Registered two-wheeler with updated Bluebook.
4. **Phone**: Android smartphone with GPS.
5. **Citizenship**: Valid Nepali Citizenship or National ID.

### How to Apply:
• Visit **/register?role=rider** and submit your details and payout account.
• Our operations team will contact you to verify documents and hand over your delivery gear.`,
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
    summary: "Free onboarding with complimentary help setting up your menu.",
    answer: `Listing your restaurant, cafe, or kitchen on Toeato is **free with 0 NPR signup or listing fee**.

### Benefits:
• **Zero Listing Fee**: No upfront setup charges.
• **Menu Setup Help**: Share photos of your printed menu and our team helps list your dishes online.
• **Weekly Bank Payouts**: Clear statements and deposits to Nepali commercial banks.
• **Simple Device Support**: Use any everyday Android phone, tablet, or laptop.

### Requirements:
1. Registered PAN or VAT Certificate number.
2. Bank account under the business or proprietor's name.
3. Outlet address within covered service areas.

Visit **/register?role=restaurant** to apply online.`,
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
    answer: `The **Toeato Customer App** holds a **4.5+ ★ rating** on the **Google Play Store and Apple App Store**, supported by **500+ reviews**.

### What Diners Appreciate:
• Reliable doorstep delivery across active cities.
• Easy Cash on Delivery (COD), eSewa, and Khalti checkout.
• Simple veg and non-veg filtering in English and Nepali.`,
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
    question: "How can I contact Toeato or visit your office?",
    badge: "Contact Info",
    summary: `Direct phone, email, and office address in ${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}.`,
    answer: `Our support team is based at our office in ${CONTACT_INFO.address.city}:

### Contact Details:
• **Address**: ${CONTACT_INFO.address.full}
• **Phone**: **${CONTACT_INFO.phone}**
• **Email**: **${CONTACT_INFO.email}**
• **Promotions**: **${CONTACT_INFO.promotionsEmail}**
• **Website**: ${CONTACT_INFO.website}
• **Support Hours**: ${CONTACT_INFO.supportHoursFull}`,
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
    summary: "Clear privacy practices, encrypted connections, and account deletion support.",
    answer: `### Toeato Privacy Commitments

• **No Third-Party Selling**: We do not sell user data to advertisers or third parties.
• **Encrypted Connections**: Communications between the app and our services use HTTPS / TLS encryption.
• **Account Deletion**: Users can request permanent account and data deletion anytime at **/delete_account**.

Read the full policy at **/privacy-policy**.`,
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
    summary: "Submit an online request to delete your Toeato account and data.",
    answer: `### Requesting Account Deletion

• **Online Form**: Submit your request at **${CONTACT_INFO.deleteAccount}** with your registered Name, Mobile Number, and Email.
• **Verification**: Our team verifies your request before processing.
• **Support**: You can also email **${CONTACT_INFO.email}** or call **${CONTACT_INFO.phone}**.`,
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

export const STARTER_PROMPTS = [
  "What is Toeato & how does it work?",
  "What is your app rating & reviews?",
  "Who is the team behind Toeato?",
  "How do I register as a delivery rider?",
  "How can I onboard my restaurant?",
  "How do restaurants receive orders?",
  "Which cities are you operating in?",
  "What are your contact details?",
];

export function matchKnowledge(query: string): KnowledgeTopic | null {
  const clean = query.toLowerCase().trim();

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
