"use client";

import { useState } from "react";
import { AboutContent } from "@/lib/data";
import { updateAboutContent } from "@/app/actions/content";
import { Save, Plus, Trash2 } from "lucide-react";

export default function AdminAboutForm({ initialAbout }: { initialAbout: AboutContent }) {
  const [about, setAbout] = useState(initialAbout);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateAboutContent(about);
      alert("About content updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update about content.");
    } finally {
      setIsSaving(false);
    }
  };

  const addService = () => {
    setAbout({
      ...about,
      services: [...about.services, { title: "", description: "", tags: [], details: "" }]
    });
  };

  const removeService = (index: number) => {
    const newServices = [...about.services];
    newServices.splice(index, 1);
    setAbout({ ...about, services: newServices });
  };

  const addProcess = () => {
    setAbout({
      ...about,
      process: [...about.process, { title: "", description: "" }]
    });
  };

  const removeProcess = (index: number) => {
    const newProcess = [...about.process];
    newProcess.splice(index, 1);
    setAbout({ ...about, process: newProcess });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="glass-card p-8 space-y-8">
        <h2 className="text-2xl font-bold text-white mb-6">General Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40">Mission Statement</label>
            <textarea
              value={about.mission}
              onChange={(e) => setAbout({ ...about, mission: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50 transition-colors min-h-[120px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40">Background Story</label>
            <textarea
              value={about.background}
              onChange={(e) => setAbout({ ...about, background: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50 transition-colors min-h-[120px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40">Core Values</label>
            <textarea
              value={about.values}
              onChange={(e) => setAbout({ ...about, values: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50 transition-colors min-h-[120px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40">Outside Work</label>
            <textarea
              value={about.outsideWork}
              onChange={(e) => setAbout({ ...about, outsideWork: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50 transition-colors min-h-[120px]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-white/40">CTA Text</label>
          <input
            type="text"
            value={about.cta}
            onChange={(e) => setAbout({ ...about, cta: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50 transition-colors"
          />
        </div>
      </div>

      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Services</h2>
          <button type="button" onClick={addService} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          {about.services.map((service, index) => (
            <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
              <button 
                type="button" 
                onClick={() => removeService(index)}
                className="absolute top-4 right-4 text-white/20 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Service Title</label>
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) => {
                      const newServices = [...about.services];
                      newServices[index].title = e.target.value;
                      setAbout({ ...about, services: newServices });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Short Description</label>
                  <input
                    type="text"
                    value={service.description}
                    onChange={(e) => {
                      const newServices = [...about.services];
                      newServices[index].description = e.target.value;
                      setAbout({ ...about, services: newServices });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Service Details</label>
                <textarea
                  value={service.details}
                  onChange={(e) => {
                    const newServices = [...about.services];
                    newServices[index].details = e.target.value;
                    setAbout({ ...about, services: newServices });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50 min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Tags (comma separated)</label>
                <input
                  type="text"
                  value={service.tags.join(", ")}
                  onChange={(e) => {
                    const newServices = [...about.services];
                    newServices[index].tags = e.target.value.split(",").map(t => t.trim());
                    setAbout({ ...about, services: newServices });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Process Steps</h2>
          <button type="button" onClick={addProcess} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Process
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.process.map((step, index) => (
            <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
              <button 
                type="button" 
                onClick={() => removeProcess(index)}
                className="absolute top-4 right-4 text-white/20 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Step {index + 1} Title</label>
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => {
                    const newProcess = [...about.process];
                    newProcess[index].title = e.target.value;
                    setAbout({ ...about, process: newProcess });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Step Description</label>
                <textarea
                  value={step.description}
                  onChange={(e) => {
                    const newProcess = [...about.process];
                    newProcess[index].description = e.target.value;
                    setAbout({ ...about, process: newProcess });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50 min-h-[100px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end sticky bottom-8 z-20">
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary px-12 py-4 shadow-2xl shadow-yellow-400/20"
        >
          {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save All Changes</>}
        </button>
      </div>
    </form>
  );
}
