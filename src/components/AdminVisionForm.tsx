"use client";

import { useState } from "react";
import { VisionContent } from "@/lib/data";
import { updateVisionContent } from "@/app/actions/content";
import { Save, Plus, Trash2 } from "lucide-react";

export default function AdminVisionForm({ initialVision }: { initialVision: VisionContent }) {
  const [vision, setVision] = useState(initialVision);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateVisionContent(vision);
      alert("Vision content updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update vision content.");
    } finally {
      setIsSaving(false);
    }
  };

  const addPillar = () => {
    setVision({
      ...vision,
      pillars: [...vision.pillars, { title: "", description: "" }]
    });
  };

  const removePillar = (index: number) => {
    const newPillars = [...vision.pillars];
    newPillars.splice(index, 1);
    setVision({ ...vision, pillars: newPillars });
  };

  const addRoadmapStep = () => {
    setVision({
      ...vision,
      roadmap: [...vision.roadmap, { phase: "", title: "", desc: "" }]
    });
  };

  const removeRoadmapStep = (index: number) => {
    const newRoadmap = [...vision.roadmap];
    newRoadmap.splice(index, 1);
    setVision({ ...vision, roadmap: newRoadmap });
  };

  const addValue = () => {
    setVision({
      ...vision,
      values: [...vision.values, { title: "", description: "" }]
    });
  };

  const removeValue = (index: number) => {
    const newValues = [...vision.values];
    newValues.splice(index, 1);
    setVision({ ...vision, values: newValues });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="glass-card p-8 space-y-8">
        <h2 className="text-2xl font-bold text-white mb-6">Hero Section</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Hero Title</label>
            <input
              type="text"
              value={vision.hero.title}
              onChange={(e) => setVision({ ...vision, hero: { ...vision.hero, title: e.target.value } })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Hero Subtitle</label>
            <input
              type="text"
              value={vision.hero.subtitle}
              onChange={(e) => setVision({ ...vision, hero: { ...vision.hero, subtitle: e.target.value } })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
            />
          </div>
        </div>
      </div>

      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Core Pillars</h2>
          <button type="button" onClick={addPillar} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Pillar
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vision.pillars.map((pillar, index) => (
            <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
              <button 
                type="button" 
                onClick={() => removePillar(index)}
                className="absolute top-4 right-4 text-white/20 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder="Title"
                value={pillar.title}
                onChange={(e) => {
                  const newPillars = [...vision.pillars];
                  newPillars[index].title = e.target.value;
                  setVision({ ...vision, pillars: newPillars });
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
              />
              <textarea
                placeholder="Description"
                value={pillar.description}
                onChange={(e) => {
                  const newPillars = [...vision.pillars];
                  newPillars[index].description = e.target.value;
                  setVision({ ...vision, pillars: newPillars });
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm min-h-[100px]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">2026 Roadmap</h2>
          <button type="button" onClick={addRoadmapStep} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Step
          </button>
        </div>
        
        <div className="space-y-6">
          {vision.roadmap.map((step, index) => (
            <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative flex flex-col md:flex-row gap-6">
              <button 
                type="button" 
                onClick={() => removeRoadmapStep(index)}
                className="absolute top-4 right-4 text-white/20 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="w-full md:w-32 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Phase</label>
                <input
                  type="text"
                  placeholder="Phase 01"
                  value={step.phase}
                  onChange={(e) => {
                    const newRoadmap = [...vision.roadmap];
                    newRoadmap[index].phase = e.target.value;
                    setVision({ ...vision, roadmap: newRoadmap });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Title</label>
                <input
                  type="text"
                  placeholder="Step Title"
                  value={step.title}
                  onChange={(e) => {
                    const newRoadmap = [...vision.roadmap];
                    newRoadmap[index].title = e.target.value;
                    setVision({ ...vision, roadmap: newRoadmap });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Description</label>
                <textarea
                  placeholder="Step Description"
                  value={step.desc}
                  onChange={(e) => {
                    const newRoadmap = [...vision.roadmap];
                    newRoadmap[index].desc = e.target.value;
                    setVision({ ...vision, roadmap: newRoadmap });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm min-h-[80px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Core Values</h2>
          <button type="button" onClick={addValue} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Value
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vision.values.map((value, index) => (
            <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
              <button 
                type="button" 
                onClick={() => removeValue(index)}
                className="absolute top-4 right-4 text-white/20 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder="Title"
                value={value.title}
                onChange={(e) => {
                  const newValues = [...vision.values];
                  newValues[index].title = e.target.value;
                  setVision({ ...vision, values: newValues });
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
              />
              <textarea
                placeholder="Description"
                value={value.description}
                onChange={(e) => {
                  const newValues = [...vision.values];
                  newValues[index].description = e.target.value;
                  setVision({ ...vision, values: newValues });
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm min-h-[100px]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8">
        <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 block">CTA Text</label>
        <input
          type="text"
          value={vision.cta}
          onChange={(e) => setVision({ ...vision, cta: e.target.value })}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50"
        />
      </div>

      <div className="flex justify-end sticky bottom-8 z-20">
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary px-12 py-4 shadow-2xl shadow-yellow-400/20"
        >
          {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save Vision Content</>}
        </button>
      </div>
    </form>
  );
}
