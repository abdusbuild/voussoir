/**
 * The brand arch: a semicircular top over a square bottom, 3:4. The vertical
 * radius is 37.5% of the height (= half the width at 3:4), so the top is an
 * exact semicircle. Static — no hover zoom or arch-specific animation.
 *
 * The photo is multiplied onto the paper, so its whites take the page's tone
 * and it reads as printed. Meant for black-and-white portraits.
 *
 * `outline` draws a hairline arch 12px outside the image, behind it, like a
 * drawn construction line. It uses oversized pixel radii, which the browser
 * scales down to half the width, so it stays a true semicircle concentric
 * with the image. Reserved for the founder portraits.
 */
export default function ArchFrame({
  src,
  alt,
  className = "",
  outline = false,
  priority = false,
  crop,
}: {
  src: string;
  alt: string;
  className?: string;
  outline?: boolean;
  priority?: boolean;
  // See `crop` in src/data/team.ts. Without it the photo fills the frame.
  crop?: { zoom: number; left: number; up: number };
}) {
  return (
    <div className={`relative isolate ${className}`}>
      {outline && (
        <div
          aria-hidden="true"
          className="absolute -inset-3 -z-10 border border-line rounded-t-[9999px]"
        />
      )}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden bg-paper-grain"
        style={{ borderRadius: "50% 50% 0 0 / 37.5% 37.5% 0 0" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={`absolute mix-blend-multiply ${
            crop ? "h-auto max-w-none" : "inset-0 h-full w-full object-cover"
          }`}
          style={
            crop && {
              width: `${crop.zoom * 100}%`,
              left: `-${crop.left}%`,
              top: `-${crop.up}%`,
            }
          }
        />
      </div>
    </div>
  );
}
