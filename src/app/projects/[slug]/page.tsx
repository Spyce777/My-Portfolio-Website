import { getContent } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar, Tag } from "lucide-react";
import { MotionDiv } from "@/components/Motion";
import Navbar from "@/components/Navbar";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects, profile } = await getContent();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar profile={profile} />
      
      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] uppercase text-white/30 hover:text-white mb-16 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to showcase
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-10 leading-[1.1]">
                {project.title}
              </h1>
              
              <div className="flex flex-wrap gap-3 mb-12">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-white/60 rounded-full border border-white/10 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-4">Overview</h3>
                  <p className="text-xl text-white/60 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-2">Category</h3>
                    <p className="text-sm font-medium text-white/80">Digital Design & Development</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-2">Year</h3>
                    <p className="text-sm font-medium text-white/80">2026</p>
                  </div>
                </div>

                <div className="pt-8">
                  <a 
                    href="#" 
                    className="btn-primary group"
                  >
                    Visit Live Project
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </MotionDiv>
          </div>

          <div className="lg:col-span-7">
            <MotionDiv 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/10 group"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </MotionDiv>
          </div>
        </div>
      </main>

      <footer className="py-20 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/20">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
        <div className="flex gap-12">
          {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
            <a key={social} href="#" className="text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors font-bold">
              {social}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
