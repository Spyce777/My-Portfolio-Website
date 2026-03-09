"use client";

import { Profile } from "@/lib/data";
import { ChevronDown, Sparkles } from "lucide-react";
import Scene from "./Scene";
import { MotionDiv, MotionH1, MotionP } from "./Motion";
import Link from "next/link";

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-20 overflow-hidden"
    >
      <Scene />
      
      {/* Subtle lighting effect overlay */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(250,204,21,0.05)_0%,_rgba(10,10,10,1)_100%)]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <MotionH1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-6xl md:text-9xl font-bold tracking-tight mb-6 text-white leading-[1.1]"
        >
          Crafting digital <br />
          <span className="yellow-gradient-text italic">experiences</span>
        </MotionH1>

        <MotionP 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-white/50 font-light mb-12 max-w-2xl mx-auto"
        >
          {profile.about}
        </MotionP>
        
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link 
            href="/#projects" 
            className="group relative flex items-center gap-3 px-10 py-5 bg-yellow-400 text-black rounded-full text-lg font-semibold overflow-hidden transition-all duration-500 hover:pr-14 active:scale-95"
          >
            <span className="relative z-10">Explore projects</span>
            <ChevronDown className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-[-45deg]" />
          </Link>
        </MotionDiv>
      </div>

      <MotionDiv 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/0 to-yellow-400/40" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/30 font-bold">Scroll to explore</span>
      </MotionDiv>
    </section>
  );
}
