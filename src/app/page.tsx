import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import SectionHeader from "@/components/SectionHeader";
import Visual from "@/components/Visual";
import ProjectGrid from "@/components/ProjectGrid";
import { featuredSlugs, projects } from "@/data/projects";
import ArchFrame from "@/components/ArchFrame";
import FactsStrip from "@/components/FactsStrip";

const featured = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p) => p !== undefined)
  .slice(0, 5);

export const metadata: Metadata = pageMetadata({
  absoluteTitle: `${site.name} | Architecture & Interior Design, Noida`,
  description: site.description,
  path: "/",
});

const linkClass =
  "link-sweep tap whitespace-nowrap font-sans text-base sm:text-[0.9375rem] font-medium text-ink-soft hover:text-accent transition-colors";

export default function Home() {
  return (
    <div>
      <JsonLd data={websiteSchema()} />
      <section className="wrap pt-10 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1>
            Built on balance.
            <br />
            Defined by intent.
          </h1>
          <p className="mt-8 text-ink-soft">
            Architecture and interior design, Noida.
          </p>
        </div>
        <Visual
          src="/hero/arch.webp"
          alt="Voussoir — architectural detail"
          label="Signature arch study"
          className="aspect-[4/5] w-full max-w-[34rem] lg:ml-auto edge-fade"
          priority
        />
      </section>

      <section className="wrap py-16">
        <SectionHeader
          title="Selected work"
          action={
            <Link href="/projects" className={linkClass}>
              All projects
            </Link>
          }
        />
        <div className="mt-12">
          <ProjectGrid projects={featured} />
        </div>
      </section>

      <FactsStrip />

      <section className="wrap py-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="max-w-xl">
          <h2 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.35] tracking-normal">
            A voussoir is one of the wedge-shaped stones that form an arch.
            Each is held in place by the others.
          </h2>
          <Link href="/studio" className={`${linkClass} mt-6`}>
            About the studio
          </Link>
        </div>
        <div className="w-full max-w-sm mx-auto lg:mr-0">
          <ArchFrame
            src="/sketches/studies-2.webp"
            alt="Pencil studies of arches and volumes"
            sketch
          />
        </div>
      </section>
    </div>
  );
}
