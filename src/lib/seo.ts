/**
 * Canonical origin of the public site. Every canonical link, og:url and
 * sitemap entry is built from this, so they always use https and the apex
 * domain, whatever host or protocol the request came in on.
 */
export const SITE_URL = "https://constellio.net";

/**
 * Absolute canonical URL for a path such as "/problem-bank/ioaa-19-05".
 * Pages pass their path without a query string: filters and tabs are views of
 * the same page, not separate pages.
 */
export function canonicalUrl(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${SITE_URL}/${clean}` : SITE_URL;
}
