import { getContent } from "@/lib/data";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";

export default async function Home() {
  const { profile, projects } = await getContent();

  return (
    <div className="relative">
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <ProjectsGrid projects={projects} />
      <Contact profile={profile} />
      <footer className="py-12 text-center text-[10px] uppercase tracking-[0.3em] text-white/20 border-t border-white/5">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
