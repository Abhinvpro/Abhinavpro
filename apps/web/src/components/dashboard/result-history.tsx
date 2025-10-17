"use client";

import Link from "next/link";
import { TrendingUp, TimerReset } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { ResultSummary } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ResultHistoryProps {
  results: ResultSummary[];
}

export function ResultHistory({ results }: ResultHistoryProps) {
  if (!results.length) {
    return (
      <Card className="border-dashed border-slate-800/80 bg-slate-950/60">
        <CardContent className="flex flex-col items-start gap-4 py-10 text-slate-300">
          <Badge variant="outline">No attempts yet</Badge>
          <p className="max-w-md text-sm text-slate-400">
            Complete an assessment to start building your analytics history.
            Scores, attempt details, and insights will appear here instantly
            after submission.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-slate-800/80 bg-slate-950/60">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl text-slate-100">
            Recent performance
          </CardTitle>
          <CardDescription className="text-slate-400">
            Track your streak and revisit detailed answer reviews anytime.
          </CardDescription>
        </div>
        <TrendingUp className="h-6 w-6 text-sky-300" />
      </CardHeader>
      <CardContent className="space-y-4">
        {results.map((result) => (
          <Link
            key={result.resultId}
            href={`/result/${result.resultId}`}
            className="flex flex-col gap-2 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-4 transition hover:border-sky-500/40 hover:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-100">
                  {result.testTitle}
                </p>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                  Attempted {formatDateTime(result.createdAt)}
                </p>
              </div>
              <Badge variant="success">
                Score {result.score}/{result.totalMarks} ({result.percentage}%)
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <TimerReset className="h-4 w-4 text-sky-300" />
              Review answers & feedback
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
