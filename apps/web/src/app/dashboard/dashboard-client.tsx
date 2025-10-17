"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Layers3, Radar } from "lucide-react";
import { useAuth } from "@/providers/auth-provider";
import { listTests, listUserResults } from "@/lib/api";
import type { ResultSummary, TestSummary } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { TestCard } from "@/components/dashboard/test-card";
import { ResultHistory } from "@/components/dashboard/result-history";
import { Badge } from "@/components/ui/badge";

export default function DashboardClient() {
  const router = useRouter();
  const { user } = useAuth();
  const [tests, setTests] = useState<TestSummary[]>([]);
  const [results, setResults] = useState<ResultSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      if (!user) {
        return;
      }

      try {
        setIsLoading(true);
        const [testCatalog, userResults] = await Promise.all([
          listTests(),
          listUserResults(user.id),
        ]);

        if (!isMounted) return;

        setTests(testCatalog);
        setResults(userResults);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, [user]);

  const handleStart = (testId: string) => {
    router.push(`/test/${testId}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:px-10 lg:px-16">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100">
              Welcome back{user ? `, ${user.name.split(" ")[0]}` : ""}
            </h1>
            <p className="text-sm text-slate-400">
              Launch a new practice exam or dive into your previous results.
            </p>
          </div>
          <Badge variant="outline" className="inline-flex items-center gap-2">
            <Radar className="h-4 w-4 text-sky-300" /> Live environment
          </Badge>
        </div>
        <Card className="border-slate-800/80 bg-slate-950/70">
          <CardContent className="flex flex-col gap-6 py-6 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                Serverless status
              </p>
              <p>All systems are healthy. AWS Lambdas are scaled to on-demand.</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Layers3 className="h-4 w-4 text-sky-300" />
              API Gateway · Lambda · DynamoDB
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)]">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-100">
              Available assessments
            </h2>
            <span className="text-xs uppercase tracking-[0.32em] text-slate-500">
              Select to begin
            </span>
          </div>
          <div className="grid gap-4">
            {isLoading && !tests.length ? (
              <SkeletonCard />
            ) : (
              tests.map((summary) => (
                <TestCard
                  key={summary.testId}
                  summary={summary}
                  onStart={handleStart}
                />
              ))
            )}
          </div>
        </div>
        <ResultHistory results={results} />
      </section>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6">
      <div className="mb-3 h-4 w-24 rounded-full bg-slate-800/70" />
      <div className="mb-4 h-7 w-3/4 rounded-full bg-slate-800/60" />
      <div className="h-4 w-full rounded-full bg-slate-800/50" />
    </div>
  );
}
