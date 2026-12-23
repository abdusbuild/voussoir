import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import ContactForm from "./ContactForm";
import FaqSection from "./FaqSection";
import { site, addressLines } from "@/config/site";

const { contact } = site;

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Studio in Noida",
  description:
    "Contact Voussoir at Urbtech Trade Centre, Sector 132, Noida. Call +91 93196 88233, email info@voussoir.in or send details of your project online.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <div className="wrap pt-16 pb-24 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <h1 className="mb-8">
            Contact
          </h1>
          <p className="max-w-sm text-ink-soft">
            Tell us where your site is and what you would like to build.
          </p>

          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm font-medium text-ink-faint mb-1">
                Studio
              </dt>
              <dd className="flex gap-2 text-ink-soft">
                <span>
                  {addressLines[0]}
                  <br />
                  {addressLines[1]}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-ink-faint mb-1">Phone</dt>
              <dd className="flex items-center gap-2">
                <a href={`tel:${contact.phone.e164}`} className="link-sweep tap hover:text-accent">
                  {contact.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-ink-faint mb-1">Email</dt>
              <dd className="flex items-center gap-2">
                <a href={`mailto:${contact.email}`} className="link-sweep tap hover:text-accent">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-ink-faint mb-1">
                Instagram
              </dt>
              <dd className="flex items-center gap-2">
                <a
                  href={contact.instagram.url}
                  className="link-sweep tap hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  {contact.instagram.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-ink-faint mb-1">
                Practice profile
              </dt>
              <dd>
                <a
                  href="/voussoir-profile.pdf"
                  download
                  className="link-sweep tap hover:text-accent"
                >
                  Download brochure (PDF, 8.7 MB)
                </a>
              </dd>
            </div>
          </dl>

        </div>

        <ContactForm />
      </div>

      <FaqSection />
    </>
  );
}
