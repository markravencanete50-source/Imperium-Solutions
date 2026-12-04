import { site } from "@/lib/content";
import { absoluteUrl, anchor, ids, logoUrl, publicEmail, sameAs } from "./config";
import { pageModified, seoPages, type SeoPath } from "./pages";
import { seoServices } from "./services";
import { servicePageFor, servicePagePath, type ServicePage } from "./servicePages";
import { postWordCount, posts, type Post } from "@/lib/blog/posts";

// Small typed helpers for schema.org JSON-LD. Everything marked up here is visible on the page.

export type JsonLdNode = { "@type": string; "@id"?: string; [key: string]: unknown };
export type JsonLdGraph = { "@context": "https://schema.org"; "@graph": JsonLdNode[] };

function postalAddress(): JsonLdNode {
  const a = site.address;
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

export function organizationNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: site.legalName,
    alternateName: site.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: logoUrl, width: 512, height: 512 },
    description: site.description,
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 11, maxValue: 50 },
    // Same name, address and phone as the Google Business Profile, and shown in the site footer.
    address: postalAddress(),
    location: {
      "@type": "Place",
      name: `${site.address.city}, ${site.address.countryName}`,
      address: postalAddress(),
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapsUrl,
    },
    telephone: site.phone,
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    knowsAbout: [
      "Offshore staffing",
      "Customer support outsourcing",
      "Virtual assistance",
      "Back office operations",
      "Project management and operations",
    ],
    // Upwork's own badge, shown on the public profile linked in sameAs.
    award: "Top Rated agency on Upwork",
    sameAs,
    ...(publicEmail
      ? {
          email: publicEmail,
          contactPoint: [
            { "@type": "ContactPoint", contactType: "customer support", email: publicEmail, telephone: site.phone, availableLanguage: "English" },
          ],
        }
      : {}),
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: absoluteUrl("/"),
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ids.org },
  };
}

export function breadcrumbNode(path: SeoPath): JsonLdNode {
  const here = seoPages[path];
  return {
    "@type": "BreadcrumbList",
    "@id": anchor(path, "breadcrumb"),
    itemListElement: [
      { "@type": "ListItem", position: 1, name: seoPages["/"].crumb, item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: here.crumb, item: absoluteUrl(path) },
    ],
  };
}

export function webPageNode(path: SeoPath): JsonLdNode {
  const page = seoPages[path];
  const url = absoluteUrl(path);
  return {
    "@type": page.schemaType,
    "@id": anchor(path, "webpage"),
    url,
    name: path === "/" ? `${site.name} | ${page.title}` : `${page.title} | ${site.name}`,
    description: page.description,
    inLanguage: "en",
    dateModified: pageModified(path),
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.org },
    publisher: { "@id": ids.org },
    ...(path === "/" ? {} : { breadcrumb: { "@id": anchor(path, "breadcrumb") } }),
  };
}

export function serviceNodes(): JsonLdNode[] {
  return seoServices.map((s) => ({
    "@type": "Service",
    "@id": anchor("/services", s.id),
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    provider: { "@id": ids.org },
    url: absoluteUrl(detailPath(s.id)),
    mainEntityOfPage: { "@id": anchor("/services", "webpage") },
  }));
}

const detailPath = (id: ServicePage["serviceId"]) => {
  const p = servicePageFor(id);
  return p ? servicePagePath(p) : "/services";
};

const areaServed = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
];

/** Graph for one service page: organization, website, the page, Home > Services > page breadcrumbs, the Service, and its FAQ. */
export function servicePageGraph(page: ServicePage): JsonLdGraph {
  const path = servicePagePath(page);
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      websiteNode(),
      {
        "@type": "WebPage",
        "@id": anchor(path, "webpage"),
        url,
        name: `${page.title} | ${site.name}`,
        description: page.description,
        inLanguage: "en",
        dateModified: page.modified,
        isPartOf: { "@id": ids.website },
        about: { "@id": anchor(path, "service") },
        breadcrumb: { "@id": anchor(path, "breadcrumb") },
        publisher: { "@id": ids.org },
      },
      {
        "@type": "BreadcrumbList",
        "@id": anchor(path, "breadcrumb"),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: seoPages["/"].crumb, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: seoPages["/services"].crumb, item: absoluteUrl("/services") },
          { "@type": "ListItem", position: 3, name: page.crumb, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": anchor(path, "service"),
        name: page.h1,
        serviceType: page.serviceType,
        description: page.answer.join(" "),
        provider: { "@id": ids.org },
        areaServed,
        url,
        mainEntityOfPage: { "@id": anchor(path, "webpage") },
      },
      faqNode(page.faq, path),
    ],
  };
}

/** The offshore staffing offer described on /offshore-staffing-philippines. */
export function offshoreServiceNode(): JsonLdNode {
  const path = "/offshore-staffing-philippines";
  return {
    "@type": "Service",
    "@id": anchor(path, "service"),
    name: "Offshore staffing in the Philippines",
    serviceType: "Offshore staffing",
    description:
      "Managed offshore customer support, virtual assistance, and back office teams based in the Philippines, recruited, trained, scheduled, and supervised by Imperium and working on the client's hours.",
    provider: { "@id": ids.org },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    url: absoluteUrl(path),
    mainEntityOfPage: { "@id": anchor(path, "webpage") },
  };
}

export function faqNode(items: { q: string; a: string }[], path: string): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": anchor(path, "faq"),
    isPartOf: { "@id": anchor(path, "webpage") },
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** The graph for a page: organization, website, the page itself, breadcrumbs, and page specific nodes. */
export function pageGraph(path: SeoPath): JsonLdGraph {
  const graph: JsonLdNode[] = [organizationNode(), websiteNode(), webPageNode(path)];
  if (path !== "/") graph.push(breadcrumbNode(path));
  if (path === "/services") graph.push(...serviceNodes());
  if (path === "/blog") graph.push(blogNode());
  if (path === "/offshore-staffing-philippines") graph.push(offshoreServiceNode());
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Path of a blog post. */
export const postPath = (post: Post) => `/blog/${post.slug}`;

/** The blog itself, listing every post. Visible on /blog. */
export function blogNode(): JsonLdNode {
  return {
    "@type": "Blog",
    "@id": anchor("/blog", "blog"),
    url: absoluteUrl("/blog"),
    name: `${site.name} blog`,
    description: seoPages["/blog"].description,
    inLanguage: "en",
    publisher: { "@id": ids.org },
    mainEntityOfPage: { "@id": anchor("/blog", "webpage") },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": anchor(postPath(p), "article"),
      headline: p.title,
      url: absoluteUrl(postPath(p)),
      datePublished: p.published,
      dateModified: p.updated,
    })),
  };
}

/** Graph for one post: organization, website, the web page, Home > Blog > post breadcrumbs, the article, and its FAQ. */
export function postGraph(post: Post): JsonLdGraph {
  const path = postPath(post);
  const url = absoluteUrl(path);
  const graph: JsonLdNode[] = [
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": anchor(path, "webpage"),
      url,
      name: post.title,
      description: post.description,
      inLanguage: "en",
      datePublished: post.published,
      dateModified: post.updated,
      isPartOf: { "@id": ids.website },
      primaryImageOfPage: { "@id": anchor(path, "image") },
      breadcrumb: { "@id": anchor(path, "breadcrumb") },
      publisher: { "@id": ids.org },
    },
    {
      "@type": "ImageObject",
      "@id": anchor(path, "image"),
      url: absoluteUrl(post.image.src),
      contentUrl: absoluteUrl(post.image.src),
      width: post.image.width,
      height: post.image.height,
      caption: post.image.alt,
    },
    {
      "@type": "BreadcrumbList",
      "@id": anchor(path, "breadcrumb"),
      itemListElement: [
        { "@type": "ListItem", position: 1, name: seoPages["/"].crumb, item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: seoPages["/blog"].crumb, item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": anchor(path, "article"),
      headline: post.title,
      description: post.description,
      image: { "@id": anchor(path, "image") },
      datePublished: post.published,
      dateModified: post.updated,
      author: { "@id": ids.org },
      publisher: { "@id": ids.org },
      mainEntityOfPage: { "@id": anchor(path, "webpage") },
      isPartOf: { "@id": anchor("/blog", "blog") },
      articleSection: post.section,
      keywords: post.keywords.join(", "),
      wordCount: postWordCount(post),
      inLanguage: "en",
    },
  ];
  if (post.faq.length) graph.push({ ...faqNode(post.faq, path), isPartOf: { "@id": anchor(path, "webpage") } });
  return { "@context": "https://schema.org", "@graph": graph };
}
