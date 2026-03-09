import { getContent } from "@/lib/data";
import AdminExperienceForm from "@/components/AdminExperienceForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function AdminExperiencePage() {
  const { experience } = await getContent();

  return (
    <div className="space-y-12">
      <header className="flex items-center gap-4">
        <Link 
          href="/admin" 
          className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Edit Experience</h1>
          <p className="text-white/40 text-sm">Manage your professional journey and education.</p>
        </div>
      </header>

      <AdminExperienceForm initialExperience={experience} />
    </div>
  );
}
