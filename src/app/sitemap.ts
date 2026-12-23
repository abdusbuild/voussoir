import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { cookiePolicy, privacyPolicy, termsOfService } from "@/data/policies";
import { absoluteUrl } from "@/lib/metadata";

// Every indexable page. lastModified is set only where the site records a
// real date (the policies); a made-up "now" on every build would tell
// search engines nothing.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["/", "/projects", "/practice", "/studio", "/contact"].map(
    (path) => ({ url: absoluteUrl(path) }),
  );

  const projectPages: MetadataRoute.Sitemap = [...projects]
    .sort((a, b) => a.order - b.order)
    .map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      images: p.gallery.map(absoluteUrl),
    }));

  const policyPages: MetadataRoute.Sitemap = (
    [
      ["/privacy-policy", privacyPolicy],
      ["/terms-of-service", termsOfService],
      ["/cookie-policy", cookiePolicy],
    ] as const
  ).map(([path, policy]) => ({
    url: absoluteUrl(path),
    lastModified: new Date(`${policy.lastUpdated} UTC`),
  }));

  return [...pages, ...projectPages, ...policyPages];
}
