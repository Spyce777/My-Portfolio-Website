"use client";

import { Project } from "@/lib/data";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionDiv, MotionH2, MotionP } from "./Motion";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="py-32 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-2xl">
          <MotionH2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Selected <span className="yellow-gradient-text italic">Projects</span>
          </MotionH2>
          <MotionP 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/40 max-w-md"
          >
            A collection of projects that define my journey in digital craft and innovation.
          </MotionP>
        </div>
        
        <MotionDiv
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link 
            href="/#projects" 
            className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-yellow-400 transition-colors"
          >
            All Projects 
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-black">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </MotionDiv>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        {projects.map((project, index) => (
          <MotionDiv
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group block"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-white/5 border border-white/5 transition-all duration-700 group-hover:border-yellow-400/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-1000 group-hover:opacity-100 group-hover:scale-105"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-yellow-400 text-black rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 transition-all duration-300 group-hover:translate-x-2 group-hover:text-yellow-400">
                    {project.title}
                  </h3>
                  <p className="text-white/40 font-light line-clamp-1 max-w-sm">
                    {project.description}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-500">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </Link>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}
