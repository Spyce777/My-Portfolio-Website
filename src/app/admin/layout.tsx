import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronDown, User } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.has("admin_auth");

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans">
      {isAuthenticated && (
        <nav className="border-b border-[#2a2a2a] bg-[#121212]/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center gap-8">
                <Link href="/admin" className="text-lg font-bold tracking-tight">
                  Admin Panel
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 p-1.5 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group">
                  <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border border-[#2a2a2a]">
                    <User className="h-4 w-4 text-zinc-500" />
                  </div>
                  <ChevronDown className="h-4 w-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}
      <main className={isAuthenticated ? "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10" : ""}>
        {children}
      </main>
    </div>
  );
}
