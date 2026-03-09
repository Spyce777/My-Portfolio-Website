"use server";

import { getContent, saveContent, Content, Project, Profile, AboutContent, ExperienceContent, VisionContent } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function updateProfile(profile: Profile) {
  const content = await getContent();
  content.profile = profile;
  await saveContent(content);
  revalidatePath("/");
  revalidatePath("/admin/profile");
}

export async function addProject(project: Omit<Project, "id">) {
  const content = await getContent();
  const newProject = {
    ...project,
    id: Math.random().toString(36).substring(2, 9),
  };
  content.projects.push(newProject);
  await saveContent(content);
  revalidatePath("/");
  revalidatePath("/admin/projects");
}

export async function updateProject(id: string, updatedProject: Partial<Project>) {
  const content = await getContent();
  const index = content.projects.findIndex((p) => p.id === id);
  if (index !== -1) {
    content.projects[index] = { ...content.projects[index], ...updatedProject };
    await saveContent(content);
    revalidatePath("/");
    revalidatePath(`/projects/${content.projects[index].slug}`);
    revalidatePath("/admin/projects");
  }
}

export async function deleteProject(id: string) {
  const content = await getContent();
  content.projects = content.projects.filter((p) => p.id !== id);
  await saveContent(content);
  revalidatePath("/");
  revalidatePath("/admin/projects");
}

export async function toggleFeatured(id: string) {
  const content = await getContent();
  const index = content.projects.findIndex((p) => p.id === id);
  if (index !== -1) {
    content.projects[index].featured = !content.projects[index].featured;
    await saveContent(content);
    revalidatePath("/");
    revalidatePath("/admin/projects");
  }
}

export async function updateAboutContent(about: AboutContent) {
  const content = await getContent();
  content.about = about;
  await saveContent(content);
  revalidatePath("/about");
  revalidatePath("/admin/about");
}

export async function updateExperienceContent(experience: ExperienceContent) {
  const content = await getContent();
  content.experience = experience;
  await saveContent(content);
  revalidatePath("/experience");
  revalidatePath("/admin/experience");
}

export async function updateVisionContent(vision: VisionContent) {
  const content = await getContent();
  content.vision = vision;
  await saveContent(content);
  revalidatePath("/vision");
  revalidatePath("/admin/vision");
}
