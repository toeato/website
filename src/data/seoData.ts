import { CONTACT_INFO } from "../config/contactInfo";
import { RIDER_FAQS, RESTAURANT_FAQS } from "../config/faqs";

export interface RouteSEOConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageWidth: string;
  ogImageHeight: string;
  ogImageType: string;
  ogImageAlt: string;
  ogType: string;
  twitterCard: "summary" | "summary_large_image";
  twitterTitle: string;
  twitterDescription: string;
  robots?: string;
  structuredData: Record<string, unknown>;
}

const DEFAULT_IMAGE_URL = `${CONTACT_INFO.website}/logo.png`;
const DEFAULT_IMAGE_META = {
  ogImage: DEFAULT_IMAGE_URL,
  ogImageWidth: "192",
  ogImageHeight: "192",
  ogImageType: "image/png",
  ogImageAlt: "Toeato logo — Online food delivery in Nepal",
  twitterCard: "summary" as const,
};

const SAME_AS_LINKS = [
  CONTACT_INFO.customerWeb,
  CONTACT_INFO.dashboard,
  CONTACT_INFO.apps.userAndroid,
  CONTACT_INFO.apps.userIOS,
  CONTACT_INFO.social.facebook,
  CONTACT_INFO.social.instagram,
];

const ORGANIZATION_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: CONTACT_INFO.address.street,
  addressLocality: CONTACT_INFO.address.city,
  addressRegion: CONTACT_INFO.address.region,
  postalCode: CONTACT_INFO.address.postalCode,
  addressCountry: CONTACT_INFO.address.countryCode,
};

const SHARED_ORGANIZATION = {
  "@type": "Organization",
  "@id": `${CONTACT_INFO.website}/#organization`,
  name: CONTACT_INFO.company,
  alternateName: CONTACT_INFO.name,
  legalName: CONTACT_INFO.company,
  url: CONTACT_INFO.website,
  logo: {
    "@type": "ImageObject",
    url: DEFAULT_IMAGE_URL,
    width: 192,
    height: 192,
  },
  telephone: CONTACT_INFO.phone,
  email: CONTACT_INFO.email,
  sameAs: SAME_AS_LINKS,
  address: ORGANIZATION_ADDRESS,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CONTACT_INFO.phone,
      contactType: "customer support",
      email: CONTACT_INFO.supportEmail,
      areaServed: CONTACT_INFO.address.countryCode,
      availableLanguage: ["en", "ne"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "22:00",
      },
    },
  ],
};

const SHARED_WEBSITE = {
  "@type": "WebSite",
  "@id": `${CONTACT_INFO.website}/#website`,
  url: CONTACT_INFO.website,
  name: "Toeato — Order Food Online Across Nepal",
  inLanguage: ["en", "ne"],
  publisher: {
    "@id": `${CONTACT_INFO.website}/#organization`,
  },
};

const SHARED_NAVIGATION = {
  "@type": "SiteNavigationElement",
  "@id": `${CONTACT_INFO.website}/#navigation`,
  name: "Toeato Main Navigation",
  hasPart: [
    {
      "@type": "WebPage",
      name: "Order on Web",
      url: CONTACT_INFO.customerWeb,
    },
    {
      "@type": "WebPage",
      name: "Product",
      url: `${CONTACT_INFO.website}/product`,
    },
    {
      "@type": "WebPage",
      name: "Partner Registration",
      url: `${CONTACT_INFO.website}/register`,
    },
    {
      "@type": "WebPage",
      name: "About Us",
      url: `${CONTACT_INFO.website}/about`,
    },
    {
      "@type": "WebPage",
      name: "Contact",
      url: `${CONTACT_INFO.website}/contact`,
    },
  ],
};

const buildBreadcrumb = (
  id: string,
  items: Array<{ name: string; url: string }>,
) => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: items.map((entry, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: entry.name,
    item: entry.url,
  })),
});

const buildFaqEntities = (items: Array<{ question: string; answer: string }>) =>
  items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

// Synced with HOME_FAQ_DATA in src/components/HomeFAQ.tsx
const HOME_FAQ_ENTITIES = buildFaqEntities([
  {
    question: "What is Toeato and where can I order?",
    answer:
      "Toeato is an online food delivery service in Nepal. You can browse nearby restaurants and place orders using the Toeato Customer App on Android (Google Play), iOS (App Store), or directly in your browser at app.toeato.com.",
  },
  {
    question: "Do I need to download an app to place an order?",
    answer:
      "No. You can browse menus, save delivery addresses, and check out straight from your mobile or desktop browser at app.toeato.com without installing an app.",
  },
  {
    question: "How are orders delivered to my doorstep?",
    answer:
      "Once a neighborhood restaurant confirms your order and prepares the meal, a nearby Toeato delivery rider picks it up and brings it directly to your chosen address.",
  },
  {
    question: "What payment options does Toeato accept?",
    answer:
      "Toeato supports Cash on Delivery (COD) as well as digital payments including eSewa, Khalti, ConnectIPS, and Fonepay.",
  },
  {
    question: "Can I use Toeato in Nepali or filter for vegetarian food?",
    answer:
      "Yes. The customer ordering experience works in both English and Nepali, and includes filters for pure vegetarian and regional cuisine options.",
  },
  {
    question: "How do Refer & Earn credits and order reward points work?",
    answer:
      "Once you have at least Rs 1,000 in prior orders, you can generate a unique referral code. When someone uses your code, you both receive 10 referral credits (1 credit = Rs 1). If an account deletes its profile and later signs up again with the same mobile number or email address, it cannot use another referral code. You also earn 1% of the item total on every order (excluding delivery charges and tips—for example, Rs 1 on a Rs 100 item total even if the payable total is Rs 150). Both referral credits and order points can be redeemed together on any order with no minimum order required.",
  },
  {
    question: "How do I get help with an order or delete my account?",
    answer:
      "You can contact our support team by phone or email anytime during support hours, or request permanent account deletion through our online form at /delete_account.",
  },
]);

// Synced with FAQ_ITEMS in src/pages/ProductPage.tsx
const PRODUCT_FAQ_ENTITIES = buildFaqEntities([
  {
    question: "What is Toeato?",
    answer:
      "Toeato is an online food delivery platform connecting diners, partner restaurants, and delivery riders across 2 active cities in Nepal.",
  },
  {
    question: "What device do restaurants need to accept orders?",
    answer:
      "Any standard Android smartphone, tablet, or web browser works. Restaurants do not need to purchase proprietary hardware to get started.",
  },
  {
    question: "Does Toeato support Cash on Delivery (COD)?",
    answer:
      "Yes. Customers can pay with Cash on Delivery as well as eSewa, Khalti, ConnectIPS, and Fonepay.",
  },
  {
    question: "How do restaurants get paid for completed orders?",
    answer:
      "Toeato sends clear weekly sales summaries and transfers payouts directly to the restaurant's registered commercial bank account.",
  },
  {
    question: "Can restaurants with more than one branch join?",
    answer:
      "Yes. Multi-branch restaurants can list each outlet on Toeato with its own menu, opening hours, and delivery coverage.",
  },
]);

// Synced directly from src/config/faqs.ts
const REGISTER_FAQ_ENTITIES = buildFaqEntities(
  [...RESTAURANT_FAQS, ...RIDER_FAQS].map((item) => ({
    question: item.q,
    answer: item.a,
  })),
);

// Synced with DELETION_FAQS in src/pages/DeleteAccountPage.tsx
const DELETE_ACCOUNT_FAQ_ENTITIES = buildFaqEntities([
  {
    question: "How long does the account deletion process take?",
    answer:
      "Once you submit your deletion request, our operations team verifies your identity and processes the deletion within 3 to 7 business days. You will receive an SMS or email confirmation once complete.",
  },
  {
    question: "Can I cancel my account deletion request after submitting?",
    answer: `Yes. If you submitted the request by mistake or changed your mind, you can cancel it within 48 hours by emailing ${CONTACT_INFO.email} or calling our ${CONTACT_INFO.address.city} hub at ${CONTACT_INFO.phone} with your Reference ID.`,
  },
  {
    question: "What happens to active orders or pending deliveries?",
    answer:
      "If you have an active in-transit food order or pending cash-on-delivery balance, the order must be delivered or refunded before the account can be permanently closed.",
  },
  {
    question: "Will I receive a confirmation once my account is deleted?",
    answer:
      "Yes. Once our technical operations team purges your profile and associated data from our production databases, an automated confirmation message will be dispatched to your registered email or phone.",
  },
  {
    question: "Can I register a new Toeato account in the future?",
    answer:
      "Yes. Deleting your account completely removes your historical credentials, preferences, and unredeemed points. You can sign up fresh anytime in the future, however if your mobile number or email address already used the referral program on a previous account, the new account will not be eligible to use another referral code.",
  },
  {
    question: "Does this delete my Restaurant or Delivery Partner profile?",
    answer:
      "This form is specifically for consumer dining accounts. If you are a registered Restaurant Partner or Delivery Courier, our merchant accounts team must conduct a final ledger reconciliation and collect any courier gear before closing your terminal.",
  },
  {
    question: "Why are completed order invoices retained for 5 to 7 years?",
    answer:
      "Under the Value Added Tax (VAT) Act and commercial accounting laws of Nepal, businesses are legally obligated to maintain audited financial sales registers for tax verification. These records are archived securely and never used for marketing.",
  },
  {
    question: "What if someone else submitted a request for my phone number?",
    answer:
      "Our security protocol includes an identity verification call or SMS to the registered mobile number prior to final deletion. If you receive an unexpected verification alert, contact us immediately to cancel the unauthorized attempt.",
  },
]);

const BASE_SEO_ROUTES: Record<string, RouteSEOConfig> = {
  "/": {
    title: "Toeato — Order Food Online Across Nepal",
    description:
      "Order meals from nearby restaurants across Nepal on Android, iOS, or web with Toeato. Pay via Cash on Delivery, eSewa, Khalti, or Fonepay.",
    keywords:
      "Toeato, order food online Nepal, food delivery Nepal, Toeato Customer App, Cash on Delivery, eSewa, Khalti, Fonepay, Birgunj food delivery",
    canonicalUrl: `${CONTACT_INFO.website}/`,
    ogTitle: "Toeato — Order Food Online Across Nepal",
    ogDescription:
      "Order meals from nearby restaurants across Nepal on Android, iOS, or web with Toeato. Pay via Cash on Delivery, eSewa, Khalti, or Fonepay.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Toeato — Order Food Online Across Nepal",
    twitterDescription:
      "Order meals from nearby restaurants across Nepal on Android, iOS, or web with Toeato. Pay via Cash on Delivery, eSewa, Khalti, or Fonepay.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MobileApplication",
          "@id": `${CONTACT_INFO.website}/#app`,
          name: "Toeato Customer App",
          applicationCategory: "FoodAndDrinkApplication",
          operatingSystem: "Android, iOS, Web",
          downloadUrl: [
            CONTACT_INFO.apps.userAndroid,
            CONTACT_INFO.apps.userIOS,
          ],
          installUrl: CONTACT_INFO.apps.userAndroid,
          url: CONTACT_INFO.customerWeb,
          description:
            "Order meals from nearby restaurants across Nepal on Android, iOS, or web with Cash on Delivery, eSewa, Khalti, ConnectIPS, and Fonepay.",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.5",
            ratingCount: "520",
            bestRating: "5",
            worstRating: "1",
          },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "NPR",
            availability: "https://schema.org/InStock",
          },
          publisher: {
            "@id": `${CONTACT_INFO.website}/#organization`,
          },
        },
        SHARED_ORGANIZATION,
        SHARED_WEBSITE,
        {
          "@type": "DeliveryService",
          "@id": `${CONTACT_INFO.website}/#deliveryservice`,
          name: "Toeato Online Food Delivery",
          provider: {
            "@id": `${CONTACT_INFO.website}/#organization`,
          },
          areaServed: [
            { "@type": "City", name: CONTACT_INFO.address.city },
            { "@type": "AdministrativeArea", name: CONTACT_INFO.address.region },
            { "@type": "Country", name: CONTACT_INFO.address.country },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Food Ordering & Delivery",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Online Food Ordering via Mobile App & Web",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Doorstep Meal Delivery",
                },
              },
            ],
          },
        },
        buildBreadcrumb(`${CONTACT_INFO.website}/#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
        ]),
        {
          "@type": "FAQPage",
          "@id": `${CONTACT_INFO.website}/#faq`,
          mainEntity: HOME_FAQ_ENTITIES,
        },
        SHARED_NAVIGATION,
      ],
    },
  },

  "/product": {
    title: "Product Overview — Apps & Ordering Tools | Toeato",
    description:
      "Explore how the Toeato Customer App, restaurant order tools, and delivery rider app work together on Android, iOS, and web across Nepal.",
    keywords:
      "Toeato product, Toeato Customer App, restaurant partner app, delivery rider app, food ordering tools Nepal",
    canonicalUrl: `${CONTACT_INFO.website}/product`,
    ogTitle: "Product Overview — Apps & Ordering Tools | Toeato",
    ogDescription:
      "Explore how the Toeato Customer App, restaurant order tools, and delivery rider app work together on Android, iOS, and web across Nepal.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Product Overview — Apps & Ordering Tools | Toeato",
    twitterDescription:
      "Explore how the Toeato Customer App, restaurant order tools, and delivery rider app work together on Android, iOS, and web across Nepal.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": `${CONTACT_INFO.website}/product#software`,
          name: "Toeato Food Delivery Suite",
          applicationCategory: "FoodAndDrinkApplication, BusinessApplication",
          operatingSystem: "Android, iOS, Web",
          url: `${CONTACT_INFO.website}/product`,
          description:
            "Simple mobile and web ordering tools connecting diners, neighborhood restaurants, and delivery riders across Nepal.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "NPR",
            availability: "https://schema.org/InStock",
          },
          publisher: {
            "@id": `${CONTACT_INFO.website}/#organization`,
          },
        },
        SHARED_ORGANIZATION,
        {
          "@type": "FAQPage",
          "@id": `${CONTACT_INFO.website}/product#faq`,
          mainEntity: PRODUCT_FAQ_ENTITIES,
        },
        buildBreadcrumb(`${CONTACT_INFO.website}/product#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          { name: "Product", url: `${CONTACT_INFO.website}/product` },
        ]),
      ],
    },
  },

  "/about": {
    title: "About Toeato — Food Delivery Built in Nepal",
    description:
      "Meet Toeato Foods & Drinks Pvt. Ltd., based in Birgunj, Nepal. Learn our story, mission, and commitment to diners and partner restaurants.",
    keywords:
      `about Toeato, ${CONTACT_INFO.company}, Birgunj food delivery, food delivery Nepal, To Eat Order Us`,
    canonicalUrl: `${CONTACT_INFO.website}/about`,
    ogTitle: "About Toeato — Food Delivery Built in Nepal",
    ogDescription:
      "Meet Toeato Foods & Drinks Pvt. Ltd., based in Birgunj, Nepal. Learn our story, mission, and commitment to diners and partner restaurants.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "About Toeato — Food Delivery Built in Nepal",
    twitterDescription:
      "Meet Toeato Foods & Drinks Pvt. Ltd., based in Birgunj, Nepal. Learn our story, mission, and commitment to diners and partner restaurants.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${CONTACT_INFO.website}/about#webpage`,
          name: "About Toeato",
          url: `${CONTACT_INFO.website}/about`,
          description:
            "The story, values, and headquarters of Toeato Foods & Drinks Pvt. Ltd. in Birgunj, Nepal.",
          mainEntity: {
            "@id": `${CONTACT_INFO.website}/#organization`,
          },
        },
        SHARED_ORGANIZATION,
        buildBreadcrumb(`${CONTACT_INFO.website}/about#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          { name: "About", url: `${CONTACT_INFO.website}/about` },
        ]),
      ],
    },
  },

  "/contact": {
    title: "Contact Toeato — Customer Support & Office",
    description:
      "Reach Toeato customer support in Birgunj, Nepal by phone or email, daily from 8:00 AM to 10:00 PM NPT, or send a message using our form.",
    keywords:
      "contact Toeato, Toeato support phone, Toeato email, Birgunj food delivery office, customer help Nepal",
    canonicalUrl: `${CONTACT_INFO.website}/contact`,
    ogTitle: "Contact Toeato — Customer Support & Office",
    ogDescription:
      "Reach Toeato customer support in Birgunj, Nepal by phone or email, daily from 8:00 AM to 10:00 PM NPT, or send a message using our form.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Contact Toeato — Customer Support & Office",
    twitterDescription:
      "Reach Toeato customer support in Birgunj, Nepal by phone or email, daily from 8:00 AM to 10:00 PM NPT, or send a message using our form.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          "@id": `${CONTACT_INFO.website}/contact#webpage`,
          name: "Contact Toeato",
          url: `${CONTACT_INFO.website}/contact`,
          description:
            "Contact Toeato customer support by phone, email, or inquiry form during daily support hours.",
          mainEntity: {
            "@id": `${CONTACT_INFO.website}/#organization`,
          },
        },
        SHARED_ORGANIZATION,
        buildBreadcrumb(`${CONTACT_INFO.website}/contact#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          { name: "Contact", url: `${CONTACT_INFO.website}/contact` },
        ]),
      ],
    },
  },

  "/register": {
    title: "Partner Registration — Restaurants & Riders | Toeato",
    description:
      "List your restaurant with free menu setup or apply as a delivery rider with Toeato in Nepal. Submit your details online for quick review.",
    keywords:
      "Toeato partner registration, register restaurant Nepal, delivery rider application Birgunj, restaurant onboarding, join Toeato",
    canonicalUrl: `${CONTACT_INFO.website}/register`,
    ogTitle: "Partner Registration — Restaurants & Riders | Toeato",
    ogDescription:
      "List your restaurant with free menu setup or apply as a delivery rider with Toeato in Nepal. Submit your details online for quick review.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Partner Registration — Restaurants & Riders | Toeato",
    twitterDescription:
      "List your restaurant with free menu setup or apply as a delivery rider with Toeato in Nepal. Submit your details online for quick review.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${CONTACT_INFO.website}/register#webpage`,
          name: "Partner Registration — Restaurants & Riders | Toeato",
          url: `${CONTACT_INFO.website}/register`,
          description:
            "Online registration form for restaurant partners and delivery riders applying to join Toeato in Nepal.",
          isPartOf: {
            "@id": `${CONTACT_INFO.website}/#website`,
          },
        },
        SHARED_ORGANIZATION,
        {
          "@type": "FAQPage",
          "@id": `${CONTACT_INFO.website}/register#faq`,
          mainEntity: REGISTER_FAQ_ENTITIES,
        },
        buildBreadcrumb(`${CONTACT_INFO.website}/register#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          {
            name: "Partner Registration",
            url: `${CONTACT_INFO.website}/register`,
          },
        ]),
      ],
    },
  },

  "/privacy-policy": {
    title: "Privacy Policy & Data Safety Commitments | Toeato",
    description:
      "Read how Toeato protects your personal information with encrypted transit, transparent data practices, and self-service deletion options.",
    keywords:
      "Toeato privacy policy, data safety, encryption in transit, personal data protection Nepal, food delivery privacy",
    canonicalUrl: `${CONTACT_INFO.website}/privacy-policy`,
    ogTitle: "Privacy Policy & Data Safety Commitments | Toeato",
    ogDescription:
      "Read how Toeato protects your personal information with encrypted transit, transparent data practices, and self-service deletion options.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Privacy Policy & Data Safety Commitments | Toeato",
    twitterDescription:
      "Read how Toeato protects your personal information with encrypted transit, transparent data practices, and self-service deletion options.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${CONTACT_INFO.website}/privacy-policy#webpage`,
          name: "Privacy Policy & Data Safety Commitments | Toeato",
          url: `${CONTACT_INFO.website}/privacy-policy`,
          description:
            "Toeato privacy policy outlining encrypted transit, data collection, usage, retention, and deletion rights.",
          isPartOf: {
            "@id": `${CONTACT_INFO.website}/#website`,
          },
        },
        SHARED_ORGANIZATION,
        buildBreadcrumb(`${CONTACT_INFO.website}/privacy-policy#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          {
            name: "Privacy Policy",
            url: `${CONTACT_INFO.website}/privacy-policy`,
          },
        ]),
      ],
    },
  },

  "/delete_account": {
    title: "Delete Account — Data Removal Request | Toeato",
    description:
      "Submit a request to permanently delete your Toeato customer account and personal data, with identity verification and clear timelines.",
    keywords:
      "delete Toeato account, account deletion request, remove personal data, data safety Nepal",
    canonicalUrl: `${CONTACT_INFO.website}/delete_account`,
    ogTitle: "Delete Account — Data Removal Request | Toeato",
    ogDescription:
      "Submit a request to permanently delete your Toeato customer account and personal data, with identity verification and clear timelines.",
    ...DEFAULT_IMAGE_META,
    ogType: "website",
    twitterTitle: "Delete Account — Data Removal Request | Toeato",
    twitterDescription:
      "Submit a request to permanently delete your Toeato customer account and personal data, with identity verification and clear timelines.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${CONTACT_INFO.website}/delete_account#webpage`,
          name: "Delete Account — Data Removal Request | Toeato",
          url: `${CONTACT_INFO.website}/delete_account`,
          description:
            "Self-service form to request permanent deletion of your Toeato customer account and associated personal data.",
          isPartOf: {
            "@id": `${CONTACT_INFO.website}/#website`,
          },
        },
        SHARED_ORGANIZATION,
        {
          "@type": "FAQPage",
          "@id": `${CONTACT_INFO.website}/delete_account#faq`,
          mainEntity: DELETE_ACCOUNT_FAQ_ENTITIES,
        },
        buildBreadcrumb(`${CONTACT_INFO.website}/delete_account#breadcrumb`, [
          { name: "Home", url: `${CONTACT_INFO.website}/` },
          {
            name: "Delete Account",
            url: `${CONTACT_INFO.website}/delete_account`,
          },
        ]),
      ],
    },
  },
};

export const SEO_DATA: Record<string, RouteSEOConfig> = {
  ...BASE_SEO_ROUTES,
  // Alias routes share canonical metadata with their primary URL to avoid duplicate indexing
  "/partner-registration": BASE_SEO_ROUTES["/register"],
  "/privacy": BASE_SEO_ROUTES["/privacy-policy"],
  "/delete-account": BASE_SEO_ROUTES["/delete_account"],
};
