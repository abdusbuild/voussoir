"use client";

import Link from "next/link";
import ProjectGrid from "@/components/ProjectGrid";
import { useSearchParams } from "next/navigation";
import {
  projects,
  categories,
  categorySlug,
  type Category,
} from "@/data/projects";

const ordered = [...projects].sort((a, b) => a.order - b.order);

// Categories with no projects are left out. Most projects first; ties keep
// the order of `categories`.
const filters = categories
  .map((c) => ({
    category: c.key,
    count: projects.filter((p) => p.categories.includes(c.key)).length,
  }))
  .filter(({ count }) => count > 0)
  .sort((a, b) => b.count - a.count);

function FilterLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`tap text-base sm:text-[0.9375rem] transition-colors ${
        active
          ? "text-accent underline decoration-1 underline-offset-4"
          : "text-ink hover:text-accent"
      }`}
    >
      {label}
    </Link>
  );
}

export function ProjectsView({ active }: { active: Category | null }) {
  const shown = active
    ? ordered.filter((p) => p.categories.includes(active))
    : ordered;

  return (
    <>
      <nav
        aria-label="Filter projects by category"
        className="mt-10 flex flex-wrap items-baseline gap-x-6 sm:gap-y-2 font-sans text-[0.9375rem] font-medium tracking-normal"
      >
        <FilterLink
          href="/projects"
          label="All"
          active={active === null}
        />
        {filters.map(({ category }) => (
          <FilterLink
            key={category}
            href={`/projects?category=${categorySlug(category)}`}
            label={category}
            active={active === category}
          />
        ))}
      </nav>

      <div className="mt-12">
        <ProjectGrid projects={shown} hooks />
      </div>
    </>
  );
}

// Reads ?category= from the URL. Unknown values fall back to All.
export default function ProjectsIndex() {
  const param = useSearchParams().get("category");
  const active =
    filters.find(({ category }) => categorySlug(category) === param)?.category ??
    null;
  return <ProjectsView active={active} />;
}
