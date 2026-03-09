"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    // In a real app, this would be a server action with proper validation
    // For this MVP, we use a simple hardcoded check (password: "admin123")
    setTimeout(() => {
      if (password === "admin123") {
        document.cookie = "admin_auth=true; path=/; max-age=86400; SameSite=Strict";
        router.push("/admin");
        router.refresh();
      } else {
        setError("Invalid password");
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card p-10 md:p-12">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="h-8 w-8 text-white/60" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Admin Portal</h1>
            <p className="text-white/40 text-sm font-light">
              Secure access for portfolio management
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-white/10"
                required
              />
              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-red-400 text-xs mt-2 ml-1 flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-red-400 rounded-full" />
                  {error}
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group w-full py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 active:scale-[0.98] disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <div className="mt-8 text-center space-y-4">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.3em]">
            Demo Access: <span className="text-white/40 font-mono lowercase">admin123</span>
          </p>
          <Link href="/" className="inline-block text-white/40 hover:text-white text-xs transition-colors">
            &larr; Back to website
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
