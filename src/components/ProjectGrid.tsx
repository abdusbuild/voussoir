import Image from "next/image";
import Link from "next/link";
import ProjectHook from "@/components/ProjectHook";
import type { Project } from "@/data/projects";

/*
 * Project grid used on the homepage and /projects — big and medium cards
 * only, never anything narrower than half the content width.
 *
 * From md, each row is a 12-column grid filled by a repeating pattern:
 * one full-width card, a 7/5 pair, a 6/6 pair, then the same with the 7/5
 * mirrored. A lone card left at the end goes full width. Below md every
 * card is full width at 4:3.
 *
 * The wrapper is a size container, so `100cqw` is the grid's own width.
 * Every card in a pair row has the same image height — a 6-column card at
 * 3:2 — so captions line up across the row.
 */

type Span = 12 | 7 | 6 | 5;
type Row = { project: Project; span: Span }[];

const PATTERN: Span[][] = [[12], [7, 5], [6, 6], [12], [5, 7], [6, 6]];

function buildRows(projects: Project[]): Row[] {
  const rows: Row[] = [];
  let i = 0;
  let p = 0;
  while (i < projects.length) {
    const left = projects.length - i;
    let spans = PATTERN[p % PATTERN.length];
    // Don't leave a pair half-empty, and don't strand the final card when
    // two remain and the pattern asks for a full-width row.
    if (left === 1) spans = [12];
    else if (left === 2 && spans.length === 1) spans = [7, 5];
    rows.push(spans.map((span, k) => ({ project: projects[i + k], span })));
    i += spans.length;
    p++;
  }
  return rows;
}

// Class names must stay literal for Tailwind to pick them up.
const spanClass: Record<Span, string> = {
  12: "md:col-span-12",
  7: "md:col-span-7",
  6: "md:col-span-6",
  5: "md:col-span-5",
};

// Full-width rows are a wide band capped to the viewport; pair rows are
// one 6-column cell at 3:2 — (100cqw - 1.5rem gap) / 2 / 1.5.
const imageClass = (span: Span) =>
  span === 12
    ? "md:aspect-auto md:h-[min(45cqw,80svh)]"
    : "md:aspect-auto md:h-[calc((100cqw-1.5rem)/3)]";

/*
 * `sizes` is the width the image renders at, not the box width: covers are
 * landscape (up to 3:2) and object-cover fills the box, so the near-square
 * 5-column box renders the photo about half the viewport wide.
 */
const imageSizes: Record<Span, string> = {
  12: "100vw",
  7: "(min-width: 768px) 60vw, 100vw",
  6: "(min-width: 768px) 50vw, 100vw",
  5: "(min-width: 768px) 50vw, 100vw",
};

function ProjectCard({
  project,
  span,
  eager,
  hooks,
}: {
  project: Project;
  span: Span;
  eager: boolean;
  hooks: boolean;
}) {
  const meta = [project.primaryCategory, project.city, project.completed];
  if (project.status && project.status !== "Completed") meta.push(project.status);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block outline-accent outline-offset-4 focus-visible:outline-2 ${spanClass[span]}`}
    >
      <div className={`relative aspect-[4/3] overflow-hidden bg-paper ${imageClass(span)}`}>
        <Image
          src={project.cover}
          alt=""
          fill
          sizes={imageSizes[span]}
          preload={eager}
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 text-[1.5rem] transition-colors group-hover:text-accent">{project.title}</h3>
      {hooks && (
        <ProjectHook hook={project.hook} className="mt-2 max-w-2xl leading-[1.6] sm:leading-snug" />
      )}
      <p className="mt-1 font-sans text-sm text-ink-soft">{meta.join(" · ")}</p>
    </Link>
  );
}

export default function ProjectGrid({
  projects,
  hooks = false,
}: {
  projects: Project[];
  // Show each project's one-line hook under its title.
  hooks?: boolean;
}) {
  const rows = buildRows(projects);

  return (
    <div className="@container space-y-14 md:space-y-20">
      {rows.map((row, r) => (
        <div
          key={row[0].project.slug}
          className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-14"
        >
          {row.map(({ project, span }) => (
            <ProjectCard
              key={project.slug}
              project={project}
              span={span}
              eager={r === 0}
              hooks={hooks}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
