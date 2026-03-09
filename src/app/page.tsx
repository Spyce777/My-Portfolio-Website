import { getContent } from "@/lib/data";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import VisionSection from "@/components/VisionSection";
import ExperienceSection from "@/components/ExperienceSection";

export default async function Home() {
  const { profile, projects, about, vision, experience } = await getContent();

  return (
    <div className="relative">
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <ProjectsGrid projects={projects} />
      <AboutSection profile={profile} about={about} />
      <VisionSection vision={vision} />
      <ExperienceSection experience={experience} />
      <Contact profile={profile} />
      <footer className="py-12 text-center text-[10px] uppercase tracking-[0.3em] text-white/20 border-t border-white/5">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
