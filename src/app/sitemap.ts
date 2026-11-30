import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/config";
import { indexedPaths, pageModified, seoPages } from "@/lib/seo/pages";
import { posts } from "@/lib/blog/posts";

// Every indexable public route. /admin and /api are excluded on purpose.
// Pages marked index: false (photo credits) are left out. lastModified is a fixed date per page
// (cacheComponents forbids new Date() while prerendering).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = indexedPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: pageModified(path),
    changeFrequency: seoPages[path].changeFrequency,
    priority: seoPages[path].priority,
  }));
  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updated,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
