import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SectionHeader from "@/components/SectionHeader";
import Visual from "@/components/Visual";
import ProcessExplorer from "@/components/ProcessExplorer";
import { approach, disciplines } from "@/data/disciplines";
import { webpSize } from "@/lib/gallery";

export const metadata: Metadata = pageMetadata({
  title: "Practice: Architecture, Interiors & Planning",
  description:
    "How Voussoir works: architecture, interiors, planning and urban design, engineering and project management, brought together as one integrated process.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <>
      {/* Starts under the transparent header, so the tint runs to the top. */}
      <section className="bg-sketch-sheet -mt-(--header-h) pt-(--header-h)">
        <div className="wrap pt-16 pb-24">
          <SectionHeader as="h1" title="Design begins with listening" />
          <p className="mt-10 max-w-2xl text-ink-soft text-[1.1875rem] leading-[1.6] sm:text-lg sm:leading-[1.65]">
            Every project starts with the place and the people who will use it.
            We work from there, through planning, drawings and coordination, to
            the finished building.
          </p>
          {/* The brightness lifts the drawing's own #f6f6f6 sheet to white, which
              multiply then drops, leaving only the lines on the section. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sketches/studies-1.webp"
            alt="Concept sketches: ideas of voids and volumes"
            {...webpSize("/sketches/studies-1.webp")}
            className="mt-16 block h-auto w-full mix-blend-multiply brightness-[1.05]"
          />
        </div>
      </section>

      <div className="wrap pb-16">
      <div className="mt-8">
        <h2 className="mb-8">Our approach</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {approach.map((item) => (
            <div key={item.title}>
              <Visual
                src={item.image}
                alt=""
                label={item.title}
                className="aspect-[4/3] w-full mb-5"
                sketch
              />
              <h3 className="mb-2">{item.title}</h3>
              <p className="text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <section id="process" className="mt-24 scroll-mt-header">
        <h2 className="mb-6">Process</h2>
        <p className="max-w-2xl text-ink-soft">
          Seven stages, from the first site visit to handing over the keys.
        </p>

        <ProcessExplorer />
      </section>

      <div className="mt-24">
        <h2 className="mb-6">Disciplines</h2>
        <p className="max-w-3xl text-ink-soft">
          Planning, architecture, interiors, engineering and project delivery,
          handled as one process.
        </p>

        {/* Discipline images are low-resolution crops from the profile PDF:
            keep them thumbnail-sized and unzoomed so the upscaling doesn't
            show. Loosen this once full-size originals land. */}
        <ul className="mt-12 border-b border-line-soft">
          {disciplines.map((d) => (
            <li
              key={d.title}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-6 border-t border-line-soft py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:gap-x-10"
            >
              <div>
                <h3>{d.title}</h3>
                <p className="mt-2 font-sans text-sm text-ink-faint">{d.tags}</p>
              </div>
              <Visual
                src={d.image}
                alt=""
                label={d.title}
                className="aspect-[4/5] w-28 lg:order-last lg:w-40"
              />
              <ul className="col-span-2 grid content-start gap-x-10 gap-y-1.5 font-sans text-[0.9375rem] text-ink-soft sm:grid-cols-2 lg:col-span-1">
                {d.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      </div>
    </>
  );
}
