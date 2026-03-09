import { getContent } from "@/lib/data";
import AdminVisionForm from "@/components/AdminVisionForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function AdminVisionPage() {
  const { vision } = await getContent();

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
          <h1 className="text-3xl font-bold text-white tracking-tight">Edit Vision</h1>
          <p className="text-white/40 text-sm">Manage your future goals and roadmap.</p>
        </div>
      </header>

      <AdminVisionForm initialVision={vision} />
    </div>
  );
}
