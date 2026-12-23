import { site } from "@/config/site";
import { ogSize } from "@/lib/metadata";
import { brandCard } from "@/lib/ogImage";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/jpeg";

export default function Image() {
  return brandCard();
}
