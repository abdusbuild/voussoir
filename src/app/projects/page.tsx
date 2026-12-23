import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import ProjectsIndex, { ProjectsView } from "./ProjectsIndex";

export const metadata: Metadata = pageMetadata({
  title: "Projects: Homes, Interiors & Workplaces",
  description:
    "Projects by Voussoir: homes, villas, interiors, workplaces and an industrial facility across Delhi NCR, Haryana and Madhya Pradesh, shown in photographs.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="wrap py-16">
      <h1>Projects</h1>
      <p className="mt-4 text-[1.1875rem] leading-[1.6] sm:text-lg sm:leading-[1.75rem] text-ink-soft">
        Homes, interiors and workplaces across Delhi NCR, Haryana and Madhya
        Pradesh.
      </p>

      {/* The filter is read from ?category= on the client. The fallback is
          the unfiltered list, so the prerendered HTML is the full page. */}
      <Suspense fallback={<ProjectsView active={null} />}>
        <ProjectsIndex />
      </Suspense>
    </div>
  );
}
