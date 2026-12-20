import { CONTACT_INFO } from "../config/contactInfo";

export interface RouteSEOConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  twitterTitle: string;
  twitterDescription: string;
  structuredData: Record<string, any>;
}

export const SEO_DATA: Record<string, RouteSEOConfig> = {
  "/": {
    title: "Toeato — Local Food Delivery in Nepal",
    description:
      "Toeato connects local diners, neighborhood restaurants, and delivery riders across Nepal with simple mobile and web ordering, Cash on Delivery, and digital wallets.",
    keywords:
      "Toeato, food delivery Nepal, order food online, local restaurants, delivery riders, Cash on Delivery, eSewa, Khalti",
    canonicalUrl: "https://toeato.com/",
    ogTitle: "Toeato — Local Food Delivery in Nepal",
    ogDescription:
      "Order local meals online, list your restaurant for free, or deliver on a flexible schedule with Toeato.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Toeato — Local Food Delivery in Nepal",
    twitterDescription:
      "Simple food ordering and local delivery for diners, restaurants, and riders across Nepal.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": "https://toeato.com/#software",
          name: "Toeato Food Delivery Software & Restaurant Management Platform",
          applicationCategory:
            "BusinessApplication, FoodAndDrinkApplication, DeliveryPlatform",
          applicationSubCategory:
            "Food Delivery Software, Restaurant Management Platform",
          operatingSystem: "Web, Android, iOS",
          softwareVersion: "3.2.0",
          description:
            "Toeato connects local diners, neighborhood restaurants, and delivery riders across Nepal with simple mobile and web ordering, Cash on Delivery, and digital wallets.",
          url: "https://toeato.com",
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
          featureList: [
            "Online food ordering on Android, iOS, and Web",
            "Cash on Delivery, eSewa, Khalti, ConnectIPS, and Fonepay",
            "Restaurant partner onboarding with menu setup support",
            "Flexible delivery rider shifts and weekly payouts",
          ],
        },
        {
          "@type": "Organization",
          "@id": `${CONTACT_INFO.website}/#organization`,
          name: CONTACT_INFO.company,
          legalName: CONTACT_INFO.company,
          url: CONTACT_INFO.website,
          logo: `${CONTACT_INFO.website}/logo.png`,
          sameAs: [
            CONTACT_INFO.customerWeb,
            CONTACT_INFO.dashboard,
            CONTACT_INFO.apps.userAndroid,
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT_INFO.address.street,
            addressLocality: CONTACT_INFO.address.city,
            addressRegion: CONTACT_INFO.address.region,
            postalCode: CONTACT_INFO.address.postalCode,
            addressCountry: CONTACT_INFO.address.countryCode,
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: CONTACT_INFO.phone,
              contactType: "customer support",
              email: CONTACT_INFO.supportEmail,
              availableLanguage: ["en", "ne"],
            },
            {
              "@type": "ContactPoint",
              telephone: CONTACT_INFO.phone,
              contactType: "sales",
              email: CONTACT_INFO.partnerEmail,
              availableLanguage: ["en", "ne"],
            },
          ],
        },
        {
          "@type": "WebSite",
          "@id": "https://toeato.com/#website",
          url: "https://toeato.com",
          name: "Toeato Food Delivery Platform",
          publisher: {
            "@id": "https://toeato.com/#organization",
          },
          potentialAction: {
            "@type": "SearchAction",
            target: "https://toeato.com/product?search={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
          ],
        },
        {
          "@type": "DeliveryService",
          "@id": "https://toeato.com/#deliveryservice",
          name: "Toeato Food Delivery & Restaurant Logistics",
          provider: {
            "@id": "https://toeato.com/#organization",
          },
          areaServed: [
            { "@type": "AdministrativeArea", name: "Madhesh Province" },
            { "@type": "City", name: "Birgunj" },
            { "@type": "Country", name: "Nepal" },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": "https://toeato.com/#faq",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Toeato and which apps are available?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato is a local food delivery service in Nepal. Customers can order via Android, iOS, or web at app.toeato.com. Restaurant partners manage orders on web or Android devices, and delivery riders use the Toeato Rider app on Android.",
              },
            },
            {
              "@type": "Question",
              name: "How do restaurants receive and manage incoming orders?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Restaurant partners receive new orders directly on their Android phone, tablet, or web browser. Staff can confirm orders, share estimated preparation times, and mark dishes unavailable anytime ingredients run out.",
              },
            },
            {
              "@type": "Question",
              name: "How are orders delivered to customers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Once a restaurant accepts an order and starts preparing the meal, a nearby Toeato delivery rider picks it up and brings it directly to the customer address.",
              },
            },
            {
              "@type": "Question",
              name: "What payment options does Toeato accept?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato supports Cash on Delivery (COD) as well as digital payments including eSewa, Khalti, ConnectIPS, and Fonepay.",
              },
            },
            {
              "@type": "Question",
              name: "How can a restaurant or cloud kitchen partner with Toeato?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Restaurants can apply online through toeato.com/register or contact our local team. Onboarding is free, and we help set up your menu and get started on any standard phone, tablet, or laptop.",
              },
            },
            {
              "@type": "Question",
              name: "How are delivery riders paid?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Delivery riders earn a base trip pay plus distance allowance, along with 100% of customer tips. Earnings are paid out weekly to eSewa, Khalti, or a Nepali bank account.",
              },
            },
          ],
        },
        {
          "@type": "SiteNavigationElement",
          "@id": "https://toeato.com/#navigation",
          name: "Toeato Platform Navigation",
          hasPart: [
            {
              "@type": "WebPage",
              name: "Product Architecture",
              url: "https://toeato.com/product",
            },
            {
              "@type": "WebPage",
              name: "Solutions",
              url: "https://toeato.com/solutions",
            },
            {
              "@type": "WebPage",
              name: "Order on Web",
              url: "https://app.toeato.com",
            },
            {
              "@type": "WebPage",
              name: "Partner Registration",
              url: "https://toeato.com/register",
            },
            {
              "@type": "WebPage",
              name: "About Us",
              url: "https://toeato.com/about",
            },
            {
              "@type": "WebPage",
              name: "Contact Operations",
              url: "https://toeato.com/contact",
            },
          ],
        },
      ],
    },
  },

  "/product": {
    title: "Product Overview | Toeato",
    description:
      "Simple tools for diners, neighborhood restaurants, and delivery riders across Nepal.",
    keywords:
      "Toeato product, food ordering app, restaurant partner portal, delivery rider app, Nepal",
    canonicalUrl: "https://toeato.com/product",
    ogTitle: "Product Overview | Toeato",
    ogDescription:
      "See how Toeato supports customers, restaurants, and delivery riders with simple mobile and web tools.",
    ogImage: "https://toeato.com/og-image-product.png",
    ogType: "website",
    twitterTitle: "Product Overview | Toeato",
    twitterDescription:
      "Simple mobile and web ordering for diners, restaurants, and delivery riders.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name: "Toeato Restaurant Management Platform & Delivery Suite",
          applicationCategory: "BusinessApplication, FoodAndDrinkApplication",
          operatingSystem: "Android, iOS, Web",
          description:
            "A unified food delivery software ecosystem connecting diners, kitchen operators, couriers, and enterprise restaurant managers.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "NPR",
          },
        },
        {
          "@type": "FAQPage",
          "@id": "https://toeato.com/product#faq",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Toeato?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato is a local food delivery platform connecting diners, neighborhood restaurants, and delivery riders across 2 active cities in Nepal.",
              },
            },
            {
              "@type": "Question",
              name: "What device do restaurants need to accept orders?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Any standard Android smartphone, tablet, or web browser works. Restaurants do not need to purchase proprietary hardware to get started.",
              },
            },
            {
              "@type": "Question",
              name: "Does Toeato support Cash on Delivery (COD)?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Customers can pay with Cash on Delivery as well as eSewa, Khalti, ConnectIPS, and Fonepay.",
              },
            },
            {
              "@type": "Question",
              name: "How do restaurants get paid for completed orders?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato sends clear weekly sales summaries and transfers payouts directly to the restaurant's registered commercial bank account.",
              },
            },
            {
              "@type": "Question",
              name: "Can restaurants with more than one branch join?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Multi-branch restaurants can list each outlet on Toeato with its own menu, opening hours, and local delivery coverage.",
              },
            },
          ],
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/product#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Product Architecture",
              item: "https://toeato.com/product",
            },
          ],
        },
      ],
    },
  },

  "/solutions": {
    title:
      "Food Delivery Software Solutions for Restaurants, Riders & Diners | Toeato",
    description:
      "Customized food delivery software solutions tailored for independent restaurants, cloud kitchens, courier fleets, and local food lovers.",
    keywords:
      "food delivery software solutions, restaurant management platform for restaurants, cloud kitchen software, courier delivery fleet solutions, food discovery, local food ordering",
    canonicalUrl: "https://toeato.com/solutions",
    ogTitle:
      "Food Delivery Software Solutions for Restaurants, Riders & Diners | Toeato",
    ogDescription:
      "Purpose-built workflows for kitchens, couriers, and consumers across Nepal.",
    ogImage: "https://toeato.com/og-image-solutions.png",
    ogType: "website",
    twitterTitle: "Food Delivery Software Solutions | Toeato",
    twitterDescription:
      "Targeted food delivery and restaurant management solutions for kitchens, couriers, and diners.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: "Restaurant Partner Onboarding Solution",
          provider: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
          },
          serviceType: "Food Delivery for Restaurants",
          description:
            "Helping local restaurants and kitchens accept online takeaway orders and receive regular weekly bank payouts.",
        },
        {
          "@type": "Service",
          name: "Local Delivery Rider Network",
          provider: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
          },
          serviceType: "Food Delivery Courier Service",
          description:
            "Flexible delivery shifts with transparent per-kilometer pay, 100% tips, and weekly digital payouts.",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Solutions",
              item: "https://toeato.com/solutions",
            },
          ],
        },
      ],
    },
  },

  "/about": {
    title: "About Toeato — Modern Food Delivery Software Built in Nepal",
    description:
      "Learn how Toeato was created to modernize food delivery and restaurant management in Nepal. Headquartered in Birgunj, empowering local eateries and couriers.",
    keywords:
      `about Toeato, food delivery software Nepal, Birgunj tech company, restaurant management platform Nepal, ${CONTACT_INFO.company}, food logistics startup`,
    canonicalUrl: "https://toeato.com/about",
    ogTitle: "About Toeato — Modern Food Delivery Software Built in Nepal",
    ogDescription:
      "Built to bring world-class food ordering technology to local neighborhoods—empowering regional eateries, creating courier livelihoods, and serving hungry patrons.",
    ogImage: "https://toeato.com/og-image-about.png",
    ogType: "website",
    twitterTitle: "About Toeato — Food Delivery Software in Nepal",
    twitterDescription:
      "Modernizing food delivery from the heart of Nepal with community-first technology.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          name: "About Toeato",
          description:
            "The story and mission behind Toeato, Nepal’s community-centered food delivery software and restaurant management platform.",
          mainEntity: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
            url: CONTACT_INFO.website,
            address: {
              "@type": "PostalAddress",
              streetAddress: CONTACT_INFO.address.street,
              addressLocality: CONTACT_INFO.address.city,
              addressRegion: CONTACT_INFO.address.region,
              postalCode: CONTACT_INFO.address.postalCode,
              addressCountry: CONTACT_INFO.address.countryCode,
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "About Us",
              item: "https://toeato.com/about",
            },
          ],
        },
      ],
    },
  },

  "/contact": {
    title: "Contact & Partner Onboarding | Toeato Food Delivery Platform",
    description:
      "Get in touch with Toeato operations in Birgunj, Nepal. Inquire about onboarding your restaurant onto our management platform, joining as a delivery rider, or enterprise solutions.",
    keywords:
      "contact Toeato, restaurant partner onboarding, food delivery software inquiries, rider recruitment Nepal, restaurant management platform support, Toeato Birgunj phone",
    canonicalUrl: "https://toeato.com/contact",
    ogTitle: "Contact & Partner Onboarding | Toeato Food Delivery Platform",
    ogDescription:
      "Partner your restaurant, register as a delivery courier, or speak with Toeato operations in Birgunj, Nepal.",
    ogImage: "https://toeato.com/og-image-contact.png",
    ogType: "website",
    twitterTitle: "Contact Toeato Operations",
    twitterDescription:
      "Grow your restaurant takeaway revenue or join our courier fleet in Nepal.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          name: "Contact Toeato",
          url: "https://toeato.com/contact",
          mainEntity: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
            telephone: CONTACT_INFO.phone,
            email: CONTACT_INFO.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: CONTACT_INFO.address.street,
              addressLocality: CONTACT_INFO.address.city,
              addressRegion: CONTACT_INFO.address.region,
              postalCode: CONTACT_INFO.address.postalCode,
              addressCountry: CONTACT_INFO.address.countryCode,
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Contact",
              item: "https://toeato.com/contact",
            },
          ],
        },
      ],
    },
  },

  "/register": {
    title: "Partner Registration — Rider & Restaurant Onboarding | Toeato",
    description:
      "Register your restaurant or join as a delivery fleet courier on Toeato. Automated onboarding, earnings projections, and fast document verification in Nepal.",
    keywords:
      "Toeato partner registration, restaurant merchant signup Nepal, food delivery rider job Birgunj, courier onboarding Nepal, join Toeato delivery fleet",
    canonicalUrl: "https://toeato.com/register",
    ogTitle: "Partner Registration — Rider & Restaurant Onboarding | Toeato",
    ogDescription:
      "Join Toeato as a restaurant partner or delivery rider. Fast verification, high earnings, and transparent weekly payouts.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Partner Registration — Toeato",
    twitterDescription:
      "Join as a restaurant partner or delivery courier on Toeato in Nepal.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: "Toeato Partner Registration Portal",
          url: "https://toeato.com/register",
          description:
            "Dedicated registration workflow for restaurant merchants and delivery riders.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/register#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Partner Registration",
              item: "https://toeato.com/register",
            },
          ],
        },
      ],
    },
  },
  "/partner-registration": {
    title: "Partner Registration — Rider & Restaurant Onboarding | Toeato",
    description:
      "Register your restaurant or join as a delivery fleet courier on Toeato. Automated onboarding, earnings projections, and fast document verification in Nepal.",
    keywords:
      "Toeato partner registration, restaurant merchant signup Nepal, food delivery rider job Birgunj, courier onboarding Nepal, join Toeato delivery fleet",
    canonicalUrl: "https://toeato.com/register",
    ogTitle: "Partner Registration — Rider & Restaurant Onboarding | Toeato",
    ogDescription:
      "Join Toeato as a restaurant partner or delivery rider. Fast verification, high earnings, and transparent weekly payouts.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Partner Registration — Toeato",
    twitterDescription:
      "Join as a restaurant partner or delivery courier on Toeato in Nepal.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: "Toeato Partner Registration Portal",
          url: "https://toeato.com/register",
          description:
            "Dedicated registration workflow for restaurant merchants and delivery riders.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/partner-registration#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Partner Registration",
              item: "https://toeato.com/register",
            },
          ],
        },
      ],
    },
  },
  "/privacy-policy": {
    title: "Privacy policy — Toeato",
    description:
      "Read Toeato's privacy and data-safety commitments: encryption in transit, deletion requests, and no third-party sharing.",
    keywords:
      "Toeato privacy policy, food delivery privacy Nepal, data safety commitments, user data deletion, encryption in transit",
    canonicalUrl: "https://toeato.com/privacy-policy",
    ogTitle: "Privacy policy — Toeato",
    ogDescription:
      "Read Toeato's privacy and data-safety commitments: encryption in transit, deletion requests, and no third-party sharing.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Privacy policy — Toeato",
    twitterDescription:
      "Read Toeato's privacy and data-safety commitments: encryption in transit, deletion requests, and no third-party sharing.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: "Privacy policy — Toeato",
          url: "https://toeato.com/privacy-policy",
          description:
            "Read Toeato's privacy and data-safety commitments: encryption in transit, deletion requests, and no third-party sharing.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/privacy-policy#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Privacy Policy",
              item: "https://toeato.com/privacy-policy",
            },
          ],
        },
      ],
    },
  },
  "/delete_account": {
    title: "Delete account — Toeato",
    description:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    keywords:
      "delete account, account deletion, privacy, data removal, Toeato account",
    canonicalUrl: "https://toeato.com/delete_account",
    ogTitle: "Delete account — Toeato",
    ogDescription:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Delete account — Toeato",
    twitterDescription:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: "Delete account — Toeato",
          url: "https://toeato.com/delete_account",
          description:
            "Request deletion of your Toeato account and associated data.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/delete_account#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Delete Account",
              item: "https://toeato.com/delete_account",
            },
          ],
        },
      ],
    },
  },
  "/delete-account": {
    title: "Delete account — Toeato",
    description:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    keywords:
      "delete account, account deletion, privacy, data removal, Toeato account",
    canonicalUrl: "https://toeato.com/delete_account",
    ogTitle: "Delete account — Toeato",
    ogDescription:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle: "Delete account — Toeato",
    twitterDescription:
      "Request deletion of your Toeato account and associated data in accordance with our data safety commitments.",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: "Delete account — Toeato",
          url: "https://toeato.com/delete_account",
          description:
            "Request deletion of your Toeato account and associated data.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://toeato.com/delete-account#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://toeato.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Delete Account",
              item: "https://toeato.com/delete_account",
            },
          ],
        },
      ],
    },
  },
};
