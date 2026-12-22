import { ContactInfo } from "./types";

/**
 * Single Source of Truth for Toeato Contact, Company & Ecosystem Information.
 * Update email, phone, address, support hours, social handles, or URLs here
 * to reflect changes across every page, component, SEO schema, and API reply.
 */
export const CONTACT_INFO: ContactInfo = {
  name: "Toeato",
  company: "Toeato Foods & Drinks Pvt. Ltd.",
  motto: "To Eat, Order Us",
  tagline: "To Eat, Order Us — Modern Food Delivery & Restaurant Platform",
  mission:
    "Build a trusted food delivery ecosystem where customers get fast service, restaurants grow their business, and delivery partners have steady earning opportunities.",

  // Primary Contact Details
  phone: "+977 9802588671",
  phoneRaw: "+9779802588671", // sanitized for tel: links
  countryDialCode: "+977",
  email: "info@toeato.com",
  supportEmail: "info@toeato.com",
  partnerEmail: "info@toeato.com",
  promotionsEmail: "promotions@toeato.com",

  // Physical Location & Addresses
  headquarters: "Birgunj, Madhesh Province, Nepal",
  address: {
    street: "Main Road, Birgunj",
    locality: "Adarshnagar",
    city: "Birgunj",
    district: "Parsa",
    region: "Madhesh Province",
    postalCode: "44300",
    country: "Nepal",
    countryCode: "NP",
    full: "Main Road, Adarshnagar, Birgunj, Parsa, Madhesh Province, Nepal (44300)",
  },

  // Support Commitments
  supportHours: "8:00 AM – 10:00 PM (Daily)",
  supportHoursFull: "Monday – Sunday, 8:00 AM – 10:00 PM NPT",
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
    userIOS: "https://apps.apple.com/us/app/toeato-food-delivery/id6766454644",
    restaurant:
      "https://play.google.com/store/apps/details?id=com.toeato.restaurant",
    delivery:
      "https://play.google.com/store/apps/details?id=com.toeato.delivery",
    admin: "https://play.google.com/store/apps/details?id=com.toeato.admin",
  },
  appPackage: "com.toeato.toeato",
};

/**
 * Backward-compatibility alias for imports referencing TOEATO_INFO.
 */
export const TOEATO_INFO = CONTACT_INFO;
