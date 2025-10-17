"use client";

import { Clock, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { TestSummary } from "@/lib/types";
import { formatTestSummary } from "@/lib/api";

interface TestCardProps {
  summary: TestSummary;
  onStart: (testId: string) => void;
}

export function TestCard({ summary, onStart }: TestCardProps) {
  return (
    <Card className="border-slate-800/80 bg-slate-950/70">
      <CardHeader className="space-y-4">
        <Badge variant="outline" className="w-fit">
          {summary.questionCount} Questions
        </Badge>
        <CardTitle className="text-2xl font-semibold text-slate-100">
          {summary.title}
        </CardTitle>
        <CardDescription className="text-slate-300">
          {summary.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-sky-300" />
            {summary.durationInMinutes} minutes
          </span>
          <span className="inline-flex items-center gap-2">
            <FileQuestion className="h-4 w-4 text-sky-300" />
            {formatTestSummary(summary)}
          </span>
        </div>
        <Button size="lg" onClick={() => onStart(summary.testId)}>
          Start assessment
        </Button>
      </CardContent>
    </Card>
  );
}
