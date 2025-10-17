"use client";

import { useState } from "react";
import { UserCog, Calendar } from "lucide-react";
import { useAuth } from "@/providers/auth-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDateTime } from "@/lib/utils";

export default function ProfileClient() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!user) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setMessage(null);
      setError(null);
      await updateProfile(name);
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-12 sm:px-10 lg:px-16">
      <Card className="border-slate-800/80 bg-slate-950/70">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-slate-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
              <UserCog className="h-5 w-5" />
            </span>
            <div>
              <CardTitle className="text-2xl">Account profile</CardTitle>
              <p className="text-sm text-slate-400">
                Manage how your name appears in dashboards and result exports.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-800/70 px-4 py-2 text-xs text-slate-400">
            <Calendar className="h-4 w-4 text-sky-300" />
            Joined {formatDateTime(user.createdAt)}
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="name">
                Full name
              </label>
              <Input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="email">
                Email
              </label>
              <Input id="email" value={user.email} disabled />
            </div>
            {message ? (
              <p className="text-sm text-emerald-300">{message}</p>
            ) : null}
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving changes..." : "Save changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
