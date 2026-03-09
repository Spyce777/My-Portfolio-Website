"use client";

import { useEffect, useState } from "react";
import { Mail, Twitter, Instagram, Linkedin, ArrowRight, Github } from "lucide-react";
import { MotionDiv, MotionH2, MotionP } from "./Motion";
import { Profile } from "@/lib/data";

export default function Contact({ profile }: { profile: Profile }) {
  const [currentTime, setCurrentTime] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(t.toUpperCase());
    };
    updateTime();
    const id = setInterval(updateTime, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <MotionH2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-8"
          >
            Let&apos;s <span className="yellow-gradient-text italic">connect.</span>
          </MotionH2>
          <MotionP 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/50 max-w-md font-light leading-relaxed mb-12"
          >
            Have a project in mind or just want to say hi? I&apos;m always open to new opportunities and interesting conversations.
          </MotionP>
          
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <a 
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 text-2xl md:text-4xl font-medium text-white hover:text-yellow-400 transition-colors"
            >
              {profile.email}
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-black group-hover:translate-x-2">
                <ArrowRight className="w-6 h-6" />
              </div>
            </a>
          </MotionDiv>
        </div>

        <div className="relative">
          <div className="yellow-card p-12 flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/30 font-bold">Socials</span>
              <div className="flex gap-8">
                {profile.socials?.github && (
                  <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 transition-all duration-300 hover:scale-110">
                    <Github className="h-6 w-6" />
                  </a>
                )}
                {profile.socials?.twitter && (
                  <a href={profile.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 transition-all duration-300 hover:scale-110">
                    <Twitter className="h-6 w-6" />
                  </a>
                )}
                {profile.socials?.linkedin && (
                  <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 transition-all duration-300 hover:scale-110">
                    <Linkedin className="h-6 w-6" />
                  </a>
                )}
                {profile.socials?.instagram && (
                  <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 transition-all duration-300 hover:scale-110">
                    <Instagram className="h-6 w-6" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/30 font-bold">Location</span>
              <p className="text-white font-medium">{profile.location} &bull; Remote Worldwide</p>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/30 font-bold">Current Time</span>
              <p className="text-white font-medium uppercase tracking-wider" suppressHydrationWarning>
                {currentTime ? `${currentTime} GMT` : "GMT"}
              </p>
            </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
