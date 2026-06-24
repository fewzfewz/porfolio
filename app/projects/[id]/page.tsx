import { getProjectById, getRelatedProjects, projects } from "@/lib/data";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/sections/ProjectDetail";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return {};
  return {
    title: `${project.title} — Fewzan Abdulkerim`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Fewzan Abdulkerim`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  const related = getRelatedProjects(id);

  return <ProjectDetail project={project} related={related} />;
}
