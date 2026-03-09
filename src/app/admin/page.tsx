import { getContent } from "@/lib/data";
import Link from "next/link";
import AdminProjectRow from "@/components/AdminProjectRow";
import AdminProfileForm from "@/components/AdminProfileForm";
import { Plus, LayoutGrid, UserCircle } from "lucide-react";

export default async function AdminPage() {
  const { projects, profile } = await getContent();

  return (
    <div className="space-y-16">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Dashboard</h1>
          <p className="text-white/40 text-sm">Welcome back, {profile.name}. Manage your digital presence.</p>
        </div>
        
        <Link
          href="/admin/projects/new"
          className="btn-primary group"
        >
          <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
          Create New Project
        </Link>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <LayoutGrid className="h-5 w-5 text-white/20" />
            <h2 className="text-xl font-bold text-white tracking-tight">Project Library</h2>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="px-6 py-5 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Project Detail</th>
                    <th className="px-6 py-5 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Status</th>
                    <th className="px-6 py-5 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {projects.map((project) => (
                    <AdminProjectRow key={project.id} project={project} />
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-20 text-center">
                        <p className="text-white/20 text-sm">No projects found. Start by creating one.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <UserCircle className="h-5 w-5 text-white/20" />
            <h2 className="text-xl font-bold text-white tracking-tight">Quick Profile</h2>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                {profile.photo ? (
                  <img src={profile.photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <UserCircle className="h-8 w-8 text-white/10" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-white">{profile.name}</h3>
                <p className="text-xs text-white/40">{profile.title}</p>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed line-clamp-3 mb-6">
              {profile.about}
            </p>
            <Link 
              href="/admin/profile" 
              className="btn-secondary w-full justify-center text-xs py-2.5"
            >
              Edit Full Profile
            </Link>
          </div>
        </div>
      </div>

      <AdminProfileForm initialProfile={profile} />
    </div>
  );
}
