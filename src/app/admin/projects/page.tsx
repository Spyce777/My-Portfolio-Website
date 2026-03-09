import { getContent } from "@/lib/data";
import Link from "next/link";
import { Plus } from "lucide-react";
import AdminProjectRow from "@/components/AdminProjectRow";

export default async function AdminProjects() {
  const { projects } = await getContent();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Projects</h1>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 rounded-lg font-medium hover:bg-zinc-200 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </Link>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50">
              <th className="px-6 py-4 text-sm font-medium text-zinc-400">Project</th>
              <th className="px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
              <th className="px-6 py-4 text-sm font-medium text-zinc-400">Tags</th>
              <th className="px-6 py-4 text-sm font-medium text-zinc-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {projects.map((project) => (
              <AdminProjectRow key={project.id} project={project} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
