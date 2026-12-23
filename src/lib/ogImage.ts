import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp, { type Sharp } from "sharp";
import { ogSize } from "@/lib/metadata";

/*
 * Link-preview images (Open Graph / Twitter), made at build time with sharp.
 * Output is JPEG: the site's WebP photos aren't read reliably by every
 * platform that unfurls links.
 */

const PAPER = "#f3efe6"; // --color-paper

const publicFile = (path: string) => readFile(join(process.cwd(), "public", path));

function jpeg(image: Sharp) {
  return image
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer()
    .then(
      (buffer) =>
        new Response(new Uint8Array(buffer), {
          headers: { "Content-Type": "image/jpeg" },
        }),
    );
}

// A photo cropped to fill 1200×630.
export async function photoCard(src: string) {
  return jpeg(sharp(await publicFile(src)).resize({ ...ogSize, fit: "cover" }));
}

// The brand lockup centred on the paper colour, for pages without a photo.
export async function brandCard() {
  const logo = await sharp(await publicFile("brand/voussoir-lockup.png"))
    .resize({ height: 400 })
    .toBuffer();
  return jpeg(
    sharp({ create: { ...ogSize, channels: 3, background: PAPER } }).composite([
      { input: logo, gravity: "centre" },
    ]),
  );
}
