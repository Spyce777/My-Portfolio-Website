import { getContent } from "@/lib/data";
import { MotionDiv, MotionH1, MotionP } from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Scene from "@/components/Scene";
import { Briefcase, Calendar, MapPin, Award, CheckCircle2 } from "lucide-react";

export default async function ExperiencePage() {
  const { experience, profile } = await getContent();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">
      <Navbar profile={profile} />
      <Scene />
      
      <main className="pt-40 pb-24 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto relative z-10">
        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-32"
        >
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-yellow-400/60 font-bold mb-4">Experience</h2>
          <MotionH1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            Digital <br />
            <span className="yellow-gradient-text italic">journey.</span>
          </MotionH1>
        </MotionDiv>

        {/* Professional Experience Section */}
        <div className="space-y-12 max-w-5xl mx-auto mb-40">
          {experience.items.map((item, index) => (
            <MotionDiv 
              key={item.role + index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="yellow-card p-12 group hover:scale-[1.01] transition-transform duration-500"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-500">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{item.role}</h3>
                    <p className="text-yellow-400/60 font-bold uppercase tracking-[0.2em] text-xs">{item.company}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2 text-white/30 text-xs font-bold uppercase tracking-widest">
                    <Calendar className="w-4 h-4" />
                    {item.duration}
                  </div>
                  <div className="flex items-center gap-2 text-white/30 text-xs font-bold uppercase tracking-widest">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                </div>
              </div>
              
              <p className="text-white/40 font-light leading-relaxed mb-8 max-w-3xl">{item.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {item.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-yellow-400 mt-1 shrink-0" />
                    <p className="text-xs text-white/50 leading-relaxed italic">{achievement}</p>
                  </div>
                ))}
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* Education & Certifications Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-40">
          <MotionDiv 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="yellow-card p-12"
          >
            <h3 className="text-3xl font-bold mb-10 flex items-center gap-4">
              <Award className="w-8 h-8 text-yellow-400" />
              Education
            </h3>
            <div className="space-y-8">
              {experience.education.map((edu, i) => (
                <div key={i} className="border-l-2 border-yellow-400/20 pl-6 relative">
                  <div className="absolute w-3 h-3 bg-yellow-400 rounded-full -left-[7px] top-2" />
                  <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                  <p className="text-yellow-400/60 font-bold uppercase tracking-widest text-[10px] mb-4">{edu.school} &bull; {edu.year}</p>
                  <p className="text-white/40 text-sm leading-relaxed">{edu.details}</p>
                </div>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="yellow-card p-12"
          >
            <h3 className="text-3xl font-bold mb-10 flex items-center gap-4">
              <Award className="w-8 h-8 text-yellow-400" />
              Certifications
            </h3>
            <div className="space-y-6">
              {experience.certifications.map((cert, i) => (
                <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center group hover:border-yellow-400/20 transition-colors">
                  <div>
                    <h4 className="font-bold text-white group-hover:text-yellow-400 transition-colors">{cert.name}</h4>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mt-1">{cert.issuer}</p>
                  </div>
                  <div className="text-xs text-white/20 font-bold">{cert.year}</div>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>

        {/* Call to Action Section */}
        <MotionDiv 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="yellow-card p-20 text-center"
        >
          <h3 className="text-3xl md:text-5xl font-bold mb-8 italic">Let's build the <span className="yellow-gradient-text">future</span> together.</h3>
          <p className="text-white/50 mb-12 max-w-2xl mx-auto">
            {experience.cta}
          </p>
          <a href="/#contact" className="btn-primary px-12 py-4">Get In Touch</a>
        </MotionDiv>
      </main>
    </div>
  );
}
