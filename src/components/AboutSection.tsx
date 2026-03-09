import { AboutContent, Profile } from "@/lib/data";
import { MotionDiv, MotionH1, MotionP } from "./Motion";
import { User, Target, Heart, Coffee, Code, Layout, Palette, Zap, Shield, BarChart } from "lucide-react";

const serviceIcons = [Code, Layout, Palette];
const processIcons = [Zap, BarChart, Shield];

export default function AboutSection({ profile, about }: { profile: Profile; about: AboutContent }) {
  return (
    <section id="about" className="pt-32 pb-24 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
        <MotionDiv initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/60 font-bold mb-4">About Me</h2>
          <MotionH1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            Building digital <br />
            <span className="yellow-gradient-text italic">narratives.</span>
          </MotionH1>
          <MotionP
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-white/60 leading-relaxed font-light mb-12"
          >
            {profile.about}
          </MotionP>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square rounded-[3rem] overflow-hidden yellow-card group"
        >
          <img src={profile.photo} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 to-transparent pointer-events-none" />
        </MotionDiv>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-40">
        <MotionDiv initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="yellow-card p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-yellow-400/10 rounded-xl">
              <Target className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold">My Mission</h3>
          </div>
          <p className="text-white/50 leading-relaxed">{about.mission}</p>
        </MotionDiv>

        <MotionDiv initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="yellow-card p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-yellow-400/10 rounded-xl">
              <User className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold">Background</h3>
          </div>
          <p className="text-white/50 leading-relaxed">{about.background}</p>
        </MotionDiv>

        <MotionDiv initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="yellow-card p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-yellow-400/10 rounded-xl">
              <Heart className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold">My Values</h3>
          </div>
          <p className="text-white/50 leading-relaxed">{about.values}</p>
        </MotionDiv>

        <MotionDiv initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="yellow-card p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-yellow-400/10 rounded-xl">
              <Coffee className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold">Outside Work</h3>
          </div>
          <p className="text-white/50 leading-relaxed">{about.outsideWork}</p>
        </MotionDiv>
      </div>

      <div className="mb-40">
        <MotionDiv initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/60 font-bold mb-4">Services</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Expertise & <span className="yellow-gradient-text italic">Offerings</span></h3>
        </MotionDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {about.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <MotionDiv
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="yellow-card p-12 group hover:scale-[1.02] transition-transform duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-8 group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-500">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{service.title}</h3>
                <p className="text-white/40 font-light leading-relaxed mb-6">{service.description}</p>
                <div className="mb-8 p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-xs text-white/30 italic">{service.details}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-white/40 rounded-full border border-white/10 group-hover:border-yellow-400/40 group-hover:text-yellow-400 transition-colors duration-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </MotionDiv>
            );
          })}
        </div>

        <div>
          <MotionDiv initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h4 className="text-2xl font-bold tracking-tight">How I <span className="yellow-gradient-text italic">Work</span></h4>
            <p className="text-white/40 mt-4 max-w-2xl mx-auto font-light">Every project follows a structured process to ensure excellence.</p>
          </MotionDiv>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {about.process.map((step, index) => {
              const Icon = processIcons[index % processIcons.length];
              return (
                <MotionDiv key={step.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="yellow-card p-10 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                  <p className="text-white/50">{step.description}</p>
                </MotionDiv>
              );
            })}
          </div>
        </div>
      </div>

      <MotionDiv initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="yellow-card p-20 text-center">
        <h3 className="text-3xl md:text-5xl font-bold mb-8 italic">Let&apos;s build the <span className="yellow-gradient-text">future</span> together.</h3>
        <p className="text-white/50 mb-12 max-w-2xl mx-auto">{about.cta}</p>
        <a href="/#contact" className="btn-primary px-12 py-4">Get In Touch</a>
      </MotionDiv>
    </section>
  );
}
