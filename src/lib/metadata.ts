import type { Metadata } from "next";
import { site } from "@/config/site";

/**
 * Per-route metadata: title, description, canonical URL and the matching
 * Open Graph / Twitter fields. Nested objects like `openGraph` replace the
 * root layout's rather than merging with it, so every route builds the
 * whole set here instead of repeating it.
 *
 * `title` is the short form ("Projects"); the root template adds
 * " | Voussoir". Pass `absoluteTitle` for the homepage, which already
 * carries the name.
 *
 * The preview image defaults to the brand card (app/opengraph-image): a
 * route that sets `openGraph` doesn't inherit the root's image file. A
 * route with its own opengraph-image file (projects) overrides this.
 */
// Link-preview image size (see lib/ogImage).
export const ogSize = { width: 1200, height: 630 };

const brandImage = {
  url: "/opengraph-image",
  ...ogSize,
  alt: `${site.name}: ${site.tagline}`,
  type: "image/jpeg",
};

export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: fullTitle,
      description,
      images: [brandImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [brandImage],
    },
  };
}

// Absolute URL for a site path, for structured data (which, unlike the
// Metadata API, doesn't resolve against metadataBase).
export function absoluteUrl(path: string) {
  return new URL(path, `${site.siteUrl}/`).toString();
}
