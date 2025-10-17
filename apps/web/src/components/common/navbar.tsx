"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatDateTime } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import { useMemo, useState } from "react";

const authedLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Profile", href: "/profile" },
];

const publicLinks = [
  { label: "Home", href: "/" },
  { label: "Login", href: "/login" },
  { label: "Sign up", href: "/signup" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navLinks = useMemo(
    () => (isAuthenticated ? authedLinks : publicLinks),
    [isAuthenticated],
  );

  const handleLogout = async () => {
    try {
      setIsSubmitting(true);
      await logout();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2 text-slate-100">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold uppercase tracking-widest text-slate-300">
              Nimbus
            </span>
            <span className="text-lg font-semibold text-slate-100">
              Testing Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 text-sm text-slate-200 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-1.5 transition",
                pathname === link.href
                  ? "bg-sky-500/20 text-sky-200"
                  : "hover:bg-slate-900",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="hidden flex-col text-right text-xs text-slate-300 sm:flex">
              <span className="font-semibold text-slate-100">{user.name}</span>
              <span className="text-slate-400">Member since {formatDateTime(user.createdAt)}</span>
            </div>
          ) : null}
          {isAuthenticated ? (
            <Button
              size="sm"
              variant="outline"
              onClick={handleLogout}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing out..." : "Sign out"}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button asChild size="sm" variant="outline">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">Sign up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
