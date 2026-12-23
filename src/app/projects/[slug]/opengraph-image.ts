import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ogSize } from "@/lib/metadata";
import { photoCard } from "@/lib/ogImage";

export const size = ogSize;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Alt text varies by project, so it's set per image rather than exported.
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return [
    {
      id: "cover",
      alt: project ? `${project.title}, ${project.location}` : "",
      size: ogSize,
      contentType,
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return photoCard(project.cover);
}
