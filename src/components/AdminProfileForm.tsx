"use client";

import { Profile } from "@/lib/data";
import { updateProfile } from "@/app/actions/content";
import { Check, User, Save } from "lucide-react";
import { useState, useTransition } from "react";
import { cn } from "@/lib/utils";

export default function AdminProfileForm({ initialProfile }: { initialProfile: Profile }) {
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);

  async function handleSubmit(formData: FormData) {
    const profile: Profile = {
      name: formData.get("name") as string,
      title: formData.get("title") as string,
      about: formData.get("about") as string,
      photo: formData.get("photo") as string || initialProfile.photo,
      email: formData.get("email") as string,
      location: formData.get("location") as string,
      socials: {
        github: formData.get("github") as string || "",
        linkedin: formData.get("linkedin") as string || "",
        twitter: formData.get("twitter") as string || "",
        instagram: formData.get("instagram") as string || "",
      },
    };

    startTransition(async () => {
      await updateProfile(profile);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    });
  }

  return (
    <div className="mt-20 pt-20 border-t border-white/5">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-2">Profile Settings</h2>
        <p className="text-sm text-white/40">Manage your public profile information and bio.</p>
      </div>

      <form action={handleSubmit} className="glass-card p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Profile Photo URL</label>
              <div className="relative group aspect-square rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center transition-all duration-500 hover:border-white/20">
                {initialProfile.photo ? (
                  <img src={initialProfile.photo} alt="Profile" className="h-full w-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <User className="h-12 w-12 text-white/10" />
                )}
              </div>
              <input
                type="text"
                name="photo"
                defaultValue={initialProfile.photo}
                placeholder="https://example.com/photo.jpg"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all font-mono"
              />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={initialProfile.name}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Professional Title</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={initialProfile.title}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Bio / About Me</label>
              <textarea
                name="about"
                rows={6}
                defaultValue={initialProfile.about}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all resize-none leading-relaxed"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Email</label>
                <input
                  type="email"
                  name="email"
                  defaultValue={initialProfile.email}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Location</label>
                <input
                  type="text"
                  name="location"
                  defaultValue={initialProfile.location}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Social Media Links</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/50">GitHub</label>
                  <input
                    type="url"
                    name="github"
                    defaultValue={initialProfile.socials.github}
                    placeholder="https://github.com/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/50">LinkedIn</label>
                  <input
                    type="url"
                    name="linkedin"
                    defaultValue={initialProfile.socials.linkedin}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/50">Twitter</label>
                  <input
                    type="url"
                    name="twitter"
                    defaultValue={initialProfile.socials.twitter}
                    placeholder="https://twitter.com/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/50">Instagram</label>
                  <input
                    type="url"
                    name="instagram"
                    defaultValue={initialProfile.socials.instagram}
                    placeholder="https://instagram.com/username"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={isPending}
                className={cn(
                  "btn-primary min-w-[160px] justify-center",
                  showSuccess && "bg-green-500 hover:bg-green-400 text-white"
                )}
              >
                {isPending ? (
                  "Updating..."
                ) : showSuccess ? (
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Updated
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="h-4 w-4" /> Save Profile
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
