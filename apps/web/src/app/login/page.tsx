"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LogIn } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/providers/auth-provider";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextRoute = params.get("next") ?? "/dashboard";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError(null);
      await login({ email, password });
      router.push(nextRoute);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl justify-center px-6 py-16 sm:px-10 lg:px-16">
      <Card className="w-full max-w-xl border-slate-800/80 bg-slate-950/70">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
            <LogIn className="h-5 w-5" />
          </div>
          <CardTitle className="text-2xl text-slate-100">Welcome back</CardTitle>
          <CardDescription className="text-slate-300">
            Sign in to launch timed assessments, track your progress, and replay
            previous results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2 text-left">
              <label className="text-sm font-medium text-slate-200" htmlFor="email">
                Email address
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-2 text-left">
              <label className="text-sm font-medium text-slate-200" htmlFor="password">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>
            {error ? (
              <p className="text-sm text-rose-300">{error}</p>
            ) : null}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
            <p className="text-center text-xs text-slate-400">
              Don&rsquo;t have an account? {" "}
              <Link href="/signup" className="text-sky-300 hover:text-sky-200">
                Create one now
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
