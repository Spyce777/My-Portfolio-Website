'use client';

import { Project } from "@/lib/data";
import { addProject, updateProject } from "@/app/actions/content";
import { Check, ArrowLeft, Save, Sparkles } from "lucide-react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProjectForm({ 
  initialProject, 
  mode = 'add' 
}: { 
  initialProject?: Project; 
  mode?: 'add' | 'edit' 
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    const projectData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      image: formData.get("image") as string,
      tags: (formData.get("tags") as string).split(",").map(t => t.trim()).filter(Boolean),
      featured: formData.get("featured") === "on",
      slug: (formData.get("slug") as string) || (formData.get("title") as string).toLowerCase().replace(/\s+/g, '-'),
    };

    startTransition(async () => {
      if (mode === 'add') {
        await addProject(projectData);
      } else if (initialProject) {
        await updateProject(initialProject.id, projectData);
      }
      router.push("/admin");
      router.refresh();
    });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link 
        href="/admin" 
        className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-10 text-sm group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Dashboard
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
          {mode === 'add' ? 'New Project' : 'Edit Project'}
        </h1>
        <p className="text-white/40 text-sm">
          {mode === 'add' ? 'Add a new piece of work to your portfolio library.' : `Updating ${initialProject?.title}`}
        </p>
      </div>

      <form action={handleSubmit} className="glass-card p-8 md:p-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Project Title</label>
            <input
              type="text"
              name="title"
              defaultValue={initialProject?.title}
              placeholder="e.g. Minimalist Dashboard"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Custom Slug (Optional)</label>
            <input
              type="text"
              name="slug"
              defaultValue={initialProject?.slug}
              placeholder="e.g. minimalist-dashboard"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-all font-mono"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Project Description</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={initialProject?.description}
            placeholder="A brief overview of the project and your role..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-all resize-none leading-relaxed"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Cover Image URL</label>
            <input
              type="text"
              name="image"
              defaultValue={initialProject?.image}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-all font-mono"
              required
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Tags (Comma separated)</label>
            <input
              type="text"
              name="tags"
              defaultValue={initialProject?.tags.join(", ")}
              placeholder="React, Next.js, Three.js"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-all"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={initialProject?.featured}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-white/10 rounded-full peer peer-checked:bg-yellow-400 transition-all"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white/40 rounded-full peer-checked:left-5 peer-checked:bg-black transition-all"></div>
            </div>
            <span className="text-sm font-medium text-white/60 group-hover:text-yellow-400 transition-colors">Featured project</span>
          </label>

          <button
            type="submit"
            disabled={isPending}
            className="btn-primary min-w-[180px] justify-center"
          >
            {isPending ? (
              "Saving..."
            ) : (
              <span className="flex items-center gap-2">
                <Save className="h-4 w-4" /> 
                {mode === 'add' ? 'Create Project' : 'Save Changes'}
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
