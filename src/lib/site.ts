/** Canonical origin of the live site. */
export const SITE_URL = "https://www.danulv.com";

/** Shared Person entity used by the JSON-LD on every page. */
export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Dan Ulv",
  alternateName: "Dan Braga Ulvestad",
  jobTitle: "Art Director",
  email: "info@danulv.com",
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Berlin",
    addressCountry: "DE",
  },
  sameAs: [
    "https://instagram.com/dan.ulv",
    "https://behance.net/danulv",
    "https://linkedin.com/in/danbragaulv",
    "https://vimeo.com/danulv",
    "https://danbraga.com",
  ],
};

/** Absolute canonical URL for a route path, e.g. "/" → "https://www.danulv.com/". */
export function canonicalUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
