"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isDashboard = pathname.startsWith("/dashboard");

  if (isAuthPage || isDashboard) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground">shopify</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#" className="text-foreground hover:text-muted-foreground transition-colors">
              Solutions
            </Link>
            <Link href="#" className="text-foreground hover:text-muted-foreground transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-foreground hover:text-muted-foreground transition-colors">
              Resources
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2.5 bg-foreground text-white text-sm font-medium rounded-full hover:bg-foreground/90 transition-colors"
          >
            Start free trial
          </Link>
        </div>
      </div>
    </nav>
  );
}
