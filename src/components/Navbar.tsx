"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MotionHeader } from "./Motion";
import { Profile } from "@/lib/data";

const navItems = [
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Vision", href: "/#vision" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar({ profile }: { profile?: Profile }) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage) return null;

  // Generate initials from name (e.g. "Brigitte Schwartz" -> "BS")
  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "BS";

  const firstName = profile?.name ? profile.name.split(" ")[0].toUpperCase() : "BRIGITTE";

  return (
    <MotionHeader 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none"
    >
      <nav className="flex items-center gap-6 px-6 py-4 glass-card pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
        <Link href="/" className="group flex items-center gap-2 mr-4 shrink-0">
          <div className="h-8 w-8 rounded-full bg-yellow-400 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-[360deg]">
            <span className="text-black font-bold text-xs">{initials}</span>
          </div>
          <span className="text-sm font-bold tracking-tighter text-white">{firstName}</span>
        </Link>
        
        <div className="flex items-center gap-6 shrink-0">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 relative group whitespace-nowrap",
                pathname === item.href ? "text-yellow-400" : "text-white/40 hover:text-yellow-400"
              )}
            >
              {item.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-[1px] bg-yellow-400 transition-all duration-300",
                pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
        </div>
      </nav>
    </MotionHeader>
  );
}
