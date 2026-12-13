import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Allow crawling so compliant search engines can read the page's noindex tag.
  // No sitemap is advertised because this assessment is not intended for indexing.
  return { rules: { userAgent: "*", allow: "/" } };
}
