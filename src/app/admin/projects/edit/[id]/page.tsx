import ProjectForm from "@/components/ProjectForm";
import { getContent } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const { projects } = await getContent();
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectForm initialProject={project} mode="edit" />;
}
