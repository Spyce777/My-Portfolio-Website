"use client";

import { Project } from "@/lib/data";
import { toggleFeatured, deleteProject } from "@/app/actions/content";
import { Star, Edit2, Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { cn } from "@/lib/utils";

export default function AdminProjectRow({ project }: { project: Project }) {
  const [isPending, startTransition] = useTransition();

  const handleToggleFeatured = () => {
    startTransition(async () => {
      await toggleFeatured(project.id);
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this project?")) {
      startTransition(async () => {
        await deleteProject(project.id);
      });
    }
  };

  return (
    <tr className={cn("hover:bg-white/[0.02] transition-colors border-b border-white/5", isPending && "opacity-50")}>
      <td className="px-6 py-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={project.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-white">{project.title}</span>
            <span className="text-xs text-white/30 font-mono">/{project.slug}</span>
          </div>
        </div>
      </td>
      <td className="px-6 py-6">
        <button
          onClick={handleToggleFeatured}
          disabled={isPending}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300",
            project.featured 
              ? "bg-yellow-400 text-black hover:bg-yellow-300" 
              : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60"
          )}
        >
          <Star className={cn("h-3 w-3", project.featured && "fill-current")} />
          {project.featured ? "Featured" : "Regular"}
        </button>
      </td>
      <td className="px-6 py-6 text-right">
        <div className="flex justify-end gap-2">
          <Link 
            href={`/projects/${project.slug}`}
            target="_blank"
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
          <Link 
            href={`/admin/projects/edit/${project.id}`}
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <Edit2 className="h-4 w-4" />
          </Link>
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition-all disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
