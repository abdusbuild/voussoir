import Link from "next/link";
import { Lockup } from "./Logo";
import { navLinks, legalLinks } from "@/data/nav";
import { site, addressLines } from "@/config/site";

const { contact } = site;

const linkClass =
  "link-sweep tap text-base sm:text-[0.9375rem] hover:text-accent transition-colors";

export default function Footer() {
  return (
    <footer className="wrap mt-24 pb-8 font-sans text-[0.9375rem] text-ink-soft">
      <div className="grid gap-10 border-t border-line-soft py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:max-lg:col-span-2">
          <Lockup className="h-auto w-44" />
        </div>

        <nav aria-label="Footer">
          <ul className="sm:space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic sm:space-y-2">
          <p className="max-sm:mb-2">
            {addressLines[0]}
            <br />
            {addressLines[1]}
          </p>
          <p>
            <a href={`tel:${contact.phone.e164}`} className={linkClass}>
              {contact.phone.display}
            </a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              {contact.email}
            </a>
          </p>
          <p>
            <a
              href={contact.instagram.url}
              className={linkClass}
              target="_blank"
              rel="noreferrer"
            >
              {contact.instagram.handle}
            </a>
          </p>
        </address>
      </div>

      <div className="flex flex-col justify-between gap-4 text-sm text-ink-faint sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-sweep tap text-base sm:text-sm hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
