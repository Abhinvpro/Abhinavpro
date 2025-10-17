import type { ReactNode } from "react";
import { Trophy, CircleCheck, CircleX, CircleDashed } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { ResultDetail } from "@/lib/types";

interface ScoreSummaryProps {
  result: ResultDetail;
}

export function ScoreSummary({ result }: ScoreSummaryProps) {
  return (
    <Card className="border-slate-800/80 bg-slate-950/70">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-2xl text-slate-100">
          <Trophy className="h-6 w-6 text-amber-400" />
          Score report
        </CardTitle>
        <CardDescription className="text-slate-300">
          {result.testTitle} • {result.score}/{result.totalMarks} correct • {result.percentage}%
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-3">
        <StatBlock
          icon={<CircleCheck className="h-6 w-6 text-emerald-400" />}
          label="Correct"
          value={result.correctAnswers}
        />
        <StatBlock
          icon={<CircleX className="h-6 w-6 text-rose-400" />}
          label="Incorrect"
          value={result.incorrectAnswers}
        />
        <StatBlock
          icon={<CircleDashed className="h-6 w-6 text-slate-400" />}
          label="Unanswered"
          value={result.unanswered}
        />
      </CardContent>
    </Card>
  );
}

function StatBlock({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-slate-200">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.32em] text-slate-500">
        {icon}
        {label}
      </div>
      <span className="text-2xl font-semibold text-slate-100">{value}</span>
    </div>
  );
}
