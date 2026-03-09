import { getContent } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Scene from "@/components/Scene";
import { MotionDiv, MotionH1, MotionP, MotionSection } from "@/components/Motion";
import { Target, Rocket, Eye, Shield, Globe, Cpu } from "lucide-react";

// Icons for pillars and values
const pillarIcons = [Target, Eye, Rocket];
const valueIcons = [Shield, Globe, Cpu];

export default async function VisionPage() {
  const { vision, profile } = await getContent();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-400/30 selection:text-yellow-400">
      <Navbar profile={profile} />
      <Scene />

      <main className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <header className="mb-20 text-center">
            <MotionH1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent uppercase"
            >
              {vision.hero.title}
            </MotionH1>
            <MotionP
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/60 max-w-2xl mx-auto"
            >
              {vision.hero.subtitle}
            </MotionP>
          </header>

          {/* Core Pillars */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {vision.pillars.map((item, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <MotionDiv
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="yellow-card p-10 group"
                >
                  <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </MotionDiv>
              );
            })}
          </section>

          {/* Detailed Roadmap */}
          <MotionSection
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <div className="yellow-card p-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 blur-[100px] rounded-full -mr-32 -mt-32" />
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-12">The 2026 Roadmap</h2>
                <div className="space-y-12">
                  {vision.roadmap.map((step, i) => (
                    <div key={i} className="flex gap-8 group">
                      <div className="text-yellow-400 font-mono text-sm pt-1 shrink-0">{step.phase}</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">{step.title}</h4>
                        <p className="text-white/60">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionSection>

          {/* Core Values */}
          <section>
            <h2 className="text-3xl font-bold mb-12 text-center">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {vision.values.map((value, index) => {
                const Icon = valueIcons[index % valueIcons.length];
                return (
                  <MotionDiv
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 mb-6 group-hover:bg-yellow-400/10 transition-colors">
                      <Icon className="w-6 h-6 text-yellow-400" />
                    </div>
                    <h4 className="text-xl font-bold mb-3">{value.title}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </MotionDiv>
                );
              })}
            </div>
          </section>

          {/* Call to Action */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 text-center"
          >
            <h2 className="text-4xl font-bold mb-8 italic">Ready to build the future?</h2>
            <a 
              href="mailto:contact@example.com" 
              className="btn-primary inline-flex items-center gap-2 group"
            >
              {vision.cta}
              <Rocket className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </MotionDiv>
        </div>
      </main>
    </div>
  );
}
