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
    title: "Toeato — Food Delivery Software & Restaurant Management Platform",
    description:
      "Toeato is the comprehensive food delivery software and restaurant management platform. Featuring real-time kitchen order ticketing (KOT), courier dispatch algorithms, cash on delivery (COD) reconciliation, and operations management.",
    keywords:
      "food delivery software, restaurant management platform, kitchen order ticketing system, KOT software, cloud kitchen POS, courier dispatch logistics, takeaway ordering system, food delivery platform Nepal, restaurant billing software, delivery fleet dispatch",
    canonicalUrl: "https://toeato.com/",
    ogTitle: "Toeato — Food Delivery Software & Restaurant Management Platform",
    ogDescription:
      "Empowering modern food delivery with specialized consumer mobile apps, kitchen tablet suites, smart courier dispatch, and real-time operations dashboards.",
    ogImage: "https://toeato.com/og-image-platform.png",
    ogType: "website",
    twitterTitle:
      "Toeato — Food Delivery Software & Restaurant Management Platform",
    twitterDescription:
      "Next-generation food delivery software and restaurant management platform for restaurants, couriers, and high-volume kitchens.",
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
            "All-in-one food delivery software and restaurant management platform featuring customer ordering apps, kitchen order ticketing (KOT), automated courier dispatch, and multi-outlet administrative telemetry.",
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
            "Real-Time Kitchen Order Ticketing (KOT)",
            "Automated Rider Proximity Dispatch Algorithm",
            "Cash on Delivery (COD) & Wallet Payment Reconciliation",
            "Live GPS Telemetry with Privacy Call Masking",
            "Menu Catalog 86 Availability Toggle",
            "Multi-Role Administrative Console & SalaryPayments Ledger",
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
              name: "What is Toeato and what platforms are supported for each user role?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato is an end-to-end food delivery software and restaurant management platform. Platform availability is tailored for each stakeholder: Customer App & Web on Android, iOS, and app.toeato.com; Delivery Rider App on Android with proximity dispatch and turn-by-turn navigation; and Restaurant Suite on Web (dashboard.toeato.com) and Android tablets for kitchen order ticketing (KOT).",
              },
            },
            {
              "@type": "Question",
              name: "How do restaurants receive and manage orders through Kitchen Order Ticketing (KOT)?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Restaurant partners use our dedicated kitchen tablet app (Android) or web portal. When a customer places an order, the terminal emits an acoustic chime. Chefs confirm orders with one tap, choose prep times (15, 20, or 35 minutes), and instantly 86 (mark sold-out) ingredients when supplies run low.",
              },
            },
            {
              "@type": "Question",
              name: "How does the courier proximity dispatch algorithm work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato uses an automated geospatial dispatch algorithm that synchronizes the estimated stove completion time with rider GPS coordinates, assigning the closest active delivery courier just as the food is boxed, ensuring hot delivery and zero idle waiting.",
              },
            },
            {
              "@type": "Question",
              name: "Does Toeato support Cash on Delivery (COD) in Nepal and how is cash reconciled?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, Cash on Delivery (COD) is natively supported alongside digital payments (eSewa, Khalti, ConnectIPS, Fonepay). Couriers collect cash at the customer doorstep, and all amounts are logged in real-time in the central operations database and reconciled systematically.",
              },
            },
            {
              "@type": "Question",
              name: "How can a restaurant or cloud kitchen partner with Toeato in Birgunj and Madhesh Province?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Restaurants can apply through our online partner portal (toeato.com/register) or contact our local operations office in Birgunj. Our team helps onboard menus, configure Veg/Non-veg dietary tags, provide tablet training, and launch your kitchen with zero hardware lock-in.",
              },
            },
            {
              "@type": "Question",
              name: "How are delivery couriers paid and what safety protections exist?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Delivery partners earn transparent kilometer rates plus delivery incentives. Earnings are tracked in real-time in the rider app and settled on schedule. Couriers benefit from automated phone call masking to safeguard customer and rider privacy.",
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
    title:
      "Food Delivery Software Suite & Restaurant Management Platform | Toeato",
    description:
      "Discover Toeato’s complete food delivery software suite: consumer ordering apps, kitchen order ticket (KOT) systems, courier dispatch logistics, and multi-unit restaurant management platforms.",
    keywords:
      "food delivery software, restaurant management platform, kitchen KOT tablet, courier dispatch app, cloud kitchen order management, restaurant POS integration, food delivery software suite, live order tracking software",
    canonicalUrl: "https://toeato.com/product",
    ogTitle:
      "Food Delivery Software Suite & Restaurant Management Platform | Toeato",
    ogDescription:
      "Explore four synchronized product suites: consumer ordering apps, kitchen KOT management, courier fleet routing, and enterprise analytics.",
    ogImage: "https://toeato.com/og-image-product.png",
    ogType: "website",
    twitterTitle:
      "Food Delivery Software Suite & Restaurant Management Platform | Toeato",
    twitterDescription:
      "Four purpose-built software products engineered for diners, commercial kitchens, couriers, and restaurant operators.",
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
              name: "What is Toeato food delivery software?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato is an end-to-end food delivery software and restaurant management platform. It combines mobile apps for consumers, a kitchen order ticketing (KOT) suite for restaurants, automated proximity-based courier dispatch, and an operations dashboard for centralized financial and order auditing.",
              },
            },
            {
              "@type": "Question",
              name: "How does the restaurant management platform handle kitchen order tickets (KOT)?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Toeato provides a dedicated kitchen tablet suite with instant acoustic alerts for new orders, one-tap preparation timers (15, 20, 35 minutes), real-time 86/sold-out ingredient toggles, and direct order status transitions that automatically notify couriers and customers.",
              },
            },
            {
              "@type": "Question",
              name: "Does Toeato support Cash on Delivery (COD) in Nepal?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Toeato was engineered from the ground up to support Cash on Delivery (COD) as well as digital wallets. Couriers reconcile doorstep cash collections systematically through our centralized SalaryPayments and COD ledger audit module.",
              },
            },
            {
              "@type": "Question",
              name: "How does the courier dispatch algorithm assign delivery riders?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Our dispatch algorithm evaluates rider proximity, historical street travel speeds, kitchen prep completion times, and order volume to assign the closest active courier right as the meal leaves the stove, minimizing idle food waiting time.",
              },
            },
            {
              "@type": "Question",
              name: "Can multi-branch restaurants synchronize menus across locations?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. The Toeato restaurant management platform supports enterprise multi-outlet chains with centralized master menu controls, localized pricing, branch-level kitchen terminals, and unified financial analytics.",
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
          name: "Restaurant Takeaway Growth & KOT Solution",
          provider: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
          },
          serviceType: "Food Delivery Software for Restaurants",
          description:
            "Empowering regional restaurants and cloud kitchens to accept online takeaway orders, automate kitchen ticketing, and receive predictable weekly bank settlements.",
        },
        {
          "@type": "Service",
          name: "Delivery Courier Fleet Management Solution",
          provider: {
            "@type": "Organization",
            name: CONTACT_INFO.company,
          },
          serviceType: "Courier Logistics & Dispatch Software",
          description:
            "Battery-efficient courier dispatch application with transparent per-kilometer rates, turn-by-turn routing, and systematic SalaryPayments auditing.",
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
