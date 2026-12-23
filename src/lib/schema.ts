import { site } from "@/config/site";
import type { Project } from "@/data/projects";
import { absoluteUrl } from "@/lib/metadata";

/*
 * schema.org structured data. Only facts already on the site go in here:
 * no ratings, reviews, opening hours or coordinates until the studio
 * supplies them.
 */

const { contact } = site;

// Stable IDs so other nodes can point at the business and the website.
export const businessId = absoluteUrl("/#business");
const websiteId = absoluteUrl("/#website");

// The studio as a local business: name, address, phone, email, Instagram.
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/voussoir-lockup.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: contact.phone.e164,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${contact.address.street}, ${contact.address.locality}`,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    sameAs: [contact.instagram.url],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function projectSchema(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        description: project.description,
        url,
        image: project.gallery.map(absoluteUrl),
        genre: project.categories,
        locationCreated: { "@type": "Place", name: project.location },
        creator: { "@id": businessId },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}
