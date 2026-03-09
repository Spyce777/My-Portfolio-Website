"use client";

import { useState } from "react";
import { ExperienceContent } from "@/lib/data";
import { updateExperienceContent } from "@/app/actions/content";
import { Save, Plus, Trash2, GripVertical } from "lucide-react";

export default function AdminExperienceForm({ initialExperience }: { initialExperience: ExperienceContent }) {
  const [experience, setExperience] = useState(initialExperience);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateExperienceContent(experience);
      alert("Experience content updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update experience content.");
    } finally {
      setIsSaving(false);
    }
  };

  const addItem = () => {
    setExperience({
      ...experience,
      items: [...experience.items, { role: "", company: "", duration: "", location: "", description: "", achievements: [] }]
    });
  };

  const removeItem = (index: number) => {
    const newItems = [...experience.items];
    newItems.splice(index, 1);
    setExperience({ ...experience, items: newItems });
  };

  const addEducation = () => {
    setExperience({
      ...experience,
      education: [...experience.education, { degree: "", school: "", year: "", details: "" }]
    });
  };

  const removeEducation = (index: number) => {
    const newEducation = [...experience.education];
    newEducation.splice(index, 1);
    setExperience({ ...experience, education: newEducation });
  };

  const addCertification = () => {
    setExperience({
      ...experience,
      certifications: [...experience.certifications, { name: "", issuer: "", year: "" }]
    });
  };

  const removeCertification = (index: number) => {
    const newCertifications = [...experience.certifications];
    newCertifications.splice(index, 1);
    setExperience({ ...experience, certifications: newCertifications });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="glass-card p-8 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Professional Experience</h2>
          <button type="button" onClick={addItem} className="btn-secondary text-xs py-2 px-4">
            <Plus className="w-4 h-4" /> Add Experience
          </button>
        </div>
        
        <div className="space-y-8">
          {experience.items.map((item, index) => (
            <div key={index} className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-6 relative">
              <button 
                type="button" 
                onClick={() => removeItem(index)}
                className="absolute top-6 right-6 text-white/20 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Role / Title</label>
                  <input
                    type="text"
                    value={item.role}
                    onChange={(e) => {
                      const newItems = [...experience.items];
                      newItems[index].role = e.target.value;
                      setExperience({ ...experience, items: newItems });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Company Name</label>
                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) => {
                      const newItems = [...experience.items];
                      newItems[index].company = e.target.value;
                      setExperience({ ...experience, items: newItems });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Duration (e.g., 2022 - Present)</label>
                  <input
                    type="text"
                    value={item.duration}
                    onChange={(e) => {
                      const newItems = [...experience.items];
                      newItems[index].duration = e.target.value;
                      setExperience({ ...experience, items: newItems });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Location</label>
                  <input
                    type="text"
                    value={item.location}
                    onChange={(e) => {
                      const newItems = [...experience.items];
                      newItems[index].location = e.target.value;
                      setExperience({ ...experience, items: newItems });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Description</label>
                <textarea
                  value={item.description}
                  onChange={(e) => {
                    const newItems = [...experience.items];
                    newItems[index].description = e.target.value;
                    setExperience({ ...experience, items: newItems });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50 min-h-[100px]"
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Achievements</label>
                {item.achievements.map((achievement, achIndex) => (
                  <div key={achIndex} className="flex gap-3">
                    <input
                      type="text"
                      value={achievement}
                      onChange={(e) => {
                        const newItems = [...experience.items];
                        newItems[index].achievements[achIndex] = e.target.value;
                        setExperience({ ...experience, items: newItems });
                      }}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-yellow-400/50"
                    />
                    <button 
                      type="button" 
                      onClick={() => {
                        const newItems = [...experience.items];
                        newItems[index].achievements.splice(achIndex, 1);
                        setExperience({ ...experience, items: newItems });
                      }}
                      className="text-white/20 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button 
                  type="button" 
                  onClick={() => {
                    const newItems = [...experience.items];
                    newItems[index].achievements.push("");
                    setExperience({ ...experience, items: newItems });
                  }}
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400/60 hover:text-yellow-400 flex items-center gap-2"
                >
                  <Plus className="w-3 h-3" /> Add Achievement
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="glass-card p-8 space-y-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Education</h2>
            <button type="button" onClick={addEducation} className="btn-secondary text-xs py-2 px-4">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          
          <div className="space-y-6">
            {experience.education.map((edu, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
                <button 
                  type="button" 
                  onClick={() => removeEducation(index)}
                  className="absolute top-4 right-4 text-white/20 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => {
                    const newEdu = [...experience.education];
                    newEdu[index].degree = e.target.value;
                    setExperience({ ...experience, education: newEdu });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                />
                <input
                  type="text"
                  placeholder="School"
                  value={edu.school}
                  onChange={(e) => {
                    const newEdu = [...experience.education];
                    newEdu[index].school = e.target.value;
                    setExperience({ ...experience, education: newEdu });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                />
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) => {
                      const newEdu = [...experience.education];
                      newEdu[index].year = e.target.value;
                      setExperience({ ...experience, education: newEdu });
                    }}
                    className="w-24 bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Details"
                    value={edu.details}
                    onChange={(e) => {
                      const newEdu = [...experience.education];
                      newEdu[index].details = e.target.value;
                      setExperience({ ...experience, education: newEdu });
                    }}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 space-y-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Certifications</h2>
            <button type="button" onClick={addCertification} className="btn-secondary text-xs py-2 px-4">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          
          <div className="space-y-6">
            {experience.certifications.map((cert, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 relative">
                <button 
                  type="button" 
                  onClick={() => removeCertification(index)}
                  className="absolute top-4 right-4 text-white/20 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Certification Name"
                  value={cert.name}
                  onChange={(e) => {
                    const newCert = [...experience.certifications];
                    newCert[index].name = e.target.value;
                    setExperience({ ...experience, certifications: newCert });
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                />
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Issuer"
                    value={cert.issuer}
                    onChange={(e) => {
                      const newCert = [...experience.certifications];
                      newCert[index].issuer = e.target.value;
                      setExperience({ ...experience, certifications: newCert });
                    }}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={cert.year}
                    onChange={(e) => {
                      const newCert = [...experience.certifications];
                      newCert[index].year = e.target.value;
                      setExperience({ ...experience, certifications: newCert });
                    }}
                    className="w-24 bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-8">
        <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 block">CTA Text</label>
        <input
          type="text"
          value={experience.cta}
          onChange={(e) => setExperience({ ...experience, cta: e.target.value })}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-400/50"
        />
      </div>

      <div className="flex justify-end sticky bottom-8 z-20">
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary px-12 py-4 shadow-2xl shadow-yellow-400/20"
        >
          {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save Experience Content</>}
        </button>
      </div>
    </form>
  );
}
