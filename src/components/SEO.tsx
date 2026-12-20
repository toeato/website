import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SEO_DATA, RouteSEOConfig } from "../data/seoData";
import { CONTACT_INFO as TOEATO_INFO } from "../config/contactInfo";

interface SEOProps {
  config?: Partial<RouteSEOConfig>;
}

export const SEO: React.FC<SEOProps> = ({ config }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Fallback to root if path not explicitly mapped
  const routeConfig = config
    ? { ...SEO_DATA["/"], ...config }
    : SEO_DATA[currentPath] || SEO_DATA["/"];

  useEffect(() => {
    // 1. Title
    document.title = routeConfig.title;

    // Helper to safely set or create a <meta> tag
    const setMetaTag = (
      selector: string,
      attrName: string,
      attrValue: string,
      content: string,
    ) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 2. Standard Meta Tags
    setMetaTag(
      'meta[name="description"]',
      "name",
      "description",
      routeConfig.description,
    );
    setMetaTag(
      'meta[name="keywords"]',
      "name",
      "keywords",
      routeConfig.keywords,
    );
    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    // 3. Open Graph Meta Tags
    setMetaTag(
      'meta[property="og:title"]',
      "property",
      "og:title",
      routeConfig.ogTitle,
    );
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      routeConfig.ogDescription,
    );
    setMetaTag(
      'meta[property="og:url"]',
      "property",
      "og:url",
      routeConfig.canonicalUrl,
    );
    setMetaTag(
      'meta[property="og:type"]',
      "property",
      "og:type",
      routeConfig.ogType || "website",
    );
    setMetaTag(
      'meta[property="og:image"]',
      "property",
      "og:image",
      routeConfig.ogImage,
    );
    setMetaTag(
      'meta[property="og:image:secure_url"]',
      "property",
      "og:image:secure_url",
      routeConfig.ogImage,
    );
    setMetaTag(
      'meta[property="og:image:type"]',
      "property",
      "og:image:type",
      "image/png",
    );
    setMetaTag(
      'meta[property="og:image:width"]',
      "property",
      "og:image:width",
      "1200",
    );
    setMetaTag(
      'meta[property="og:image:height"]',
      "property",
      "og:image:height",
      "630",
    );
    setMetaTag(
      'meta[property="og:image:alt"]',
      "property",
      "og:image:alt",
      routeConfig.ogTitle,
    );
    setMetaTag(
      'meta[property="og:site_name"]',
      "property",
      "og:site_name",
      "Toeato",
    );
    setMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_US");
    setMetaTag(
      'meta[property="og:locale:alternate"]',
      "property",
      "og:locale:alternate",
      "ne_NP",
    );

    // 4. Twitter Card Meta Tags
    setMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "twitter:card",
      "summary_large_image",
    );
    setMetaTag(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      routeConfig.twitterTitle,
    );
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      routeConfig.twitterDescription,
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      routeConfig.ogImage,
    );
    setMetaTag(
      'meta[name="twitter:image:alt"]',
      "name",
      "twitter:image:alt",
      routeConfig.twitterTitle,
    );
    setMetaTag(
      'meta[name="twitter:site"]',
      "name",
      "twitter:site",
      TOEATO_INFO.social.twitter,
    );
    setMetaTag(
      'meta[name="twitter:creator"]',
      "name",
      "twitter:creator",
      TOEATO_INFO.social.twitter,
    );

    // 5. Regional & Geographic Meta Tags (Local SEO for Nepal / Madhesh Province / Birgunj)
    setMetaTag('meta[name="geo.region"]', "name", "geo.region", "NP-P2");
    setMetaTag(
      'meta[name="geo.placename"]',
      "name",
      "geo.placename",
      "Birgunj, Parsa, Nepal",
    );
    setMetaTag(
      'meta[name="geo.position"]',
      "name",
      "geo.position",
      "27.0135;84.8783",
    );
    setMetaTag('meta[name="ICBM"]', "name", "ICBM", "27.0135, 84.8783");

    // 6. Canonical & Alternate Hreflang Links
    let canonicalLink = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", routeConfig.canonicalUrl);

    const setLinkAlternate = (hreflang: string, href: string) => {
      let link = document.querySelector(
        `link[rel="alternate"][hreflang="${hreflang}"]`,
      ) as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute("href", href);
    };

    setLinkAlternate("x-default", routeConfig.canonicalUrl);
    setLinkAlternate("en", routeConfig.canonicalUrl);
    setLinkAlternate("ne", routeConfig.canonicalUrl);

    // 7. Schema.org Structured Data (JSON-LD)
    const scriptId = "toeato-route-structured-data";
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement("script");
      scriptTag.id = scriptId;
      scriptTag.type = "application/ld+json";
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(routeConfig.structuredData, null, 2);

    return () => {
      // Optional cleanup if needed
    };
  }, [currentPath, routeConfig]);

  return null;
};
