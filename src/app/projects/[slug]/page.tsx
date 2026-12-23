import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProjectGallery from "@/components/ProjectGallery";
import ShareButton from "@/components/ShareButton";
import { projects, type Project } from "@/data/projects";
import { gallerySlides } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { projectSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  // The project's opengraph-image (its cover as a JPEG) is picked up from
  // the file next to this page.
  return pageMetadata({
    title: `${project.title}, ${project.city}`,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

// Write-ups may mark a phrase with *asterisks*; it is set as plain text.
const plain = (text: string) => text.replace(/\*([^*]+)\*/g, "$1");

function facts(project: Project) {
  // "Completed" only when the status says so; with no status, just the year.
  const status: [string, string] = !project.status
    ? ["Year", project.completed]
    : project.status === "Completed"
      ? ["Status", `Completed ${project.completed}`]
      : ["Status", project.status];
  return [
    ["Client", project.client],
    ["Location", project.location],
    ["Area", project.area],
    status,
    ["Team", project.team?.join(", ")],
    ["Photography", project.photographers?.join(", ")],
  ].filter((row): row is [string, string] => !!row[1]);
}

// Projects sharing the most categories first, then site order.
function related(project: Project, count = 3) {
  const shared = (p: Project) =>
    p.categories.filter((c) => project.categories.includes(c)).length;
  return projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => shared(b) - shared(a) || a.order - b.order)
    .slice(0, count);
}

const labelClass = "font-sans text-sm";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Keyed: Next dev flags JSX props handed to a client component as unkeyed
  // list children otherwise.
  const heroOverlay = (
    <div key="overlay">
      <p className={`${labelClass} text-paper/85`}>{project.primaryCategory}, {project.city}</p>
      <h1 className="mt-3 max-w-4xl text-paper">{project.title}</h1>
    </div>
  );

  const intro = (
    <div key="intro" className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-soft py-5">
        <Link
          href="/projects"
          className="link-sweep tap group inline-flex! items-center gap-2 font-sans text-[0.9375rem] font-medium text-ink-soft hover:text-accent transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 "
            aria-hidden="true"
          >
            <path
              d="M19 12H5M11 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          All projects
        </Link>
        <ShareButton title={`${project.title} — Voussoir`} />
      </div>

      <dl className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-6 border-b border-line-soft py-8">
        {facts(project).map(([label, value]) => (
          <div key={label}>
            <dt className={`${labelClass} text-ink-faint`}>{label}</dt>
            <dd className="mt-1.5 font-sans text-[0.9375rem] font-medium text-ink">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mx-auto max-w-3xl py-12 sm:py-16 text-[1.5rem] leading-[1.45] sm:text-[1.75rem] sm:leading-[1.4]">
        {plain(project.summary)}
      </p>
    </div>
  );

  // Drafts prefixed "TODO" never render in production, and render with a
  // dashed outline in development (as ProjectHook does).
  const isDev = process.env.NODE_ENV === "development";
  const interludes = (project.narrative ?? [])
    .filter((paragraph) => isDev || !paragraph.startsWith("TODO"))
    .map((paragraph, i) => {
      const draft = paragraph.startsWith("TODO");
      return (
        <div key={i} className="mx-auto max-w-3xl py-10 sm:py-14">
          <p
            className={`text-ink-soft sm:text-[1.3125rem] sm:leading-[1.65] ${
              draft ? "outline-1 outline-dashed outline-offset-4 outline-accent" : ""
            }`}
          >
            {plain(draft ? paragraph.replace(/^TODO:\s*/, "") : paragraph)}
          </p>
        </div>
      );
    });

  const more = related(project);

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <ProjectGallery
        slides={gallerySlides(
          project.gallery.map((src, i) => ({
            src,
            alt: `${project.title} — view ${i + 1}`,
            drawing: project.drawings?.[i + 1],
          })),
        )}
        heroOverlay={heroOverlay}
        intro={intro}
        interludes={interludes}
      />

      <section className="wrap pt-20 sm:pt-28 pb-16">
        <div className="flex items-baseline justify-between gap-4 border-t border-line-soft pt-8">
          <h2>More projects</h2>
          <Link
            href="/projects"
            className="link-sweep tap font-sans text-[0.9375rem] font-medium text-ink-soft hover:text-accent transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group block outline-accent outline-offset-4 focus-visible:outline-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-soft">
                <Image
                  src={p.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 384px, (min-width: 768px) calc(33vw - 32px), calc(100vw - 40px)"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className={`${labelClass} mt-1 text-ink-soft`}>
                {p.primaryCategory} · {p.city}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
