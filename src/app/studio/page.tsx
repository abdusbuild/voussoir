import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SectionHeader from "@/components/SectionHeader";
import ArchFrame from "@/components/ArchFrame";
import { team } from "@/data/team";
import { values } from "@/data/values";

export const metadata: Metadata = pageMetadata({
  title: "Studio and People",
  description:
    "Voussoir is named after the wedge-shaped stones in an arch. Meet founder and architect Nandini Singh and founding advisors Ravi N. Singh and Ismita Singh.",
  path: "/studio",
});

export default function StudioPage() {
  return (
    <div className="wrap py-16">
      <section id="idea" className="scroll-mt-header">
        <h1 className="h2-style mb-10">
          Why the name
        </h1>
        <p className="max-w-2xl text-ink-soft">
          A voussoir is one of the wedge-shaped stones in an arch. Take one out
          and the arch comes down. Buildings are like that too. Move a wall and
          the structure, the light and the services all have to move with it.
        </p>
      </section>

      <section id="team" className="mt-24 scroll-mt-header">
        <SectionHeader title="People" />

        <div className="mt-16 space-y-24">
          {team.map((person) => (
            <div
              key={person.slug}
              id={person.slug}
              className="grid gap-10 scroll-mt-header lg:grid-cols-[320px_minmax(0,42rem)]"
            >
              <div className="w-full max-w-xs lg:sticky lg:top-28 lg:self-start">
                <ArchFrame
                  src={`/team/${person.slug}.webp`}
                  alt={`${person.name}, ${person.role}`}
                  crop={person.crop}
                />
              </div>
              <div>
                <h2 className="mb-1">{person.name}</h2>
                <p className="font-sans text-sm text-ink-soft mb-6">
                  {person.role}
                </p>
                <div className="space-y-4 text-ink-soft">
                  {person.bio.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {person.experience && (
                  <details className="group mt-10 border-t border-line pt-6 text-left">
                    <summary className="font-sans cursor-pointer list-none flex items-baseline justify-between gap-4">
                      <span>
                        <span className="block text-base sm:text-[0.9375rem] font-medium text-ink mb-1">
                          Earlier experience
                        </span>
                        <span className="block text-sm text-ink-soft">
                          {person.experience.length} projects before Voussoir
                        </span>
                      </span>
                      <span className="text-base sm:text-[0.9375rem] font-medium text-ink-soft group-open:hidden">
                        View +
                      </span>
                      <span className="text-base sm:text-[0.9375rem] font-medium text-ink-soft hidden group-open:inline">
                        Close −
                      </span>
                    </summary>
                    <p className="mt-4 font-sans text-sm text-ink-faint">
                      A selection of projects undertaken prior to the establishment of Voussoir.
                    </p>
                    <ul className="mt-4 sm:columns-2 gap-8 font-sans text-sm text-ink-soft">
                      {person.experience.map((project) => (
                        <li key={project} className="break-inside-avoid py-1">
                          {project}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="values" className="mt-24 scroll-mt-header">
        <SectionHeader title="Values" />
        <ul className="mt-10 border-b border-line-soft">
          {values.map((v) => (
            <li
              key={v.title}
              className="grid gap-x-10 gap-y-1 border-t border-line-soft py-5 sm:grid-cols-2 sm:items-baseline"
            >
              <h3>{v.title}</h3>
              <p className="text-ink-soft">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
