import { ContactInfo } from "./types";

export const NEPAL_CITIES = [
  "Birgunj (Madhesh Province)",
  "Kalaiya (Bara, Madhesh Province)",
  "Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur)",
  "Pokhara (Gandaki Province)",
  "Hetauda (Bagmati Province)",
  "Janakpur (Madhesh Province)",
  "Chitwan / Bharatpur",
  "Other City in Nepal",
];

/**
 * Centralized Contact & Company Information for Toeato Website
 * Change contact details here to update them across all website pages and SEO schemas.
 */
export const CONTACT_INFO: ContactInfo = {
  name: "Toeato",
  company: "Toeato Pvt. Ltd.",
  motto: "To Eat, Order Us",
  tagline: "To Eat, Order Us — Modern Food Delivery & Restaurant Platform",
  mission:
    "Build a trusted food delivery ecosystem where customers get fast service, restaurants grow their business, and delivery partners have steady earning opportunities.",

  // Primary Contact Details
  phone: "+977 9814245916",
  phoneRaw: "+9779814245916", // sanitized for tel: links
  email: "toeato1@gmail.com",
  supportEmail: "toeato1@gmail.com",
  partnerEmail: "toeato1@gmail.com",

  // Physical Location & Addresses
  headquarters: "Birgunj-10, Madhesh Province, Nepal",
  address: {
    street: "Main Road, Birgunj-10",
    locality: "Adarshnagar",
    city: "Birgunj",
    district: "Parsa",
    region: "Madhesh Province",
    postalCode: "44300",
    country: "Nepal",
    countryCode: "NP",
    full: "Main Road, Adarshnagar, Birgunj-10, Parsa, Madhesh Province, Nepal (44300)",
  },

  // Support Commitments
  supportHours: "8:00 AM – 10:00 PM (Daily)",
  responseSLA: "Responses typically provided within 24 business hours.",

  // Social & Brand Links
  social: {
    twitter: "@toeato",
    facebook: "https://facebook.com/toeato",
    instagram: "https://instagram.com/toeato",
  },

  // Web & Ecosystem Links
  website: "https://toeato.com",
  customerWeb: "https://app.toeato.com",
  dashboard: "https://admin.toeato.com",
  privacyPolicy: "/privacy-policy",
  deleteAccount: "/delete_account",

  // Application Downloads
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
};

/**
 * Backward compatibility alias so existing imports referencing TOEATO_INFO continue to work seamlessly.
 */
export const TOEATO_INFO = CONTACT_INFO;
