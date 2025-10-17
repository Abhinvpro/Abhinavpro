import { CheckCircle, XCircle, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ResultBreakdownItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AnswerReviewProps {
  answers: ResultBreakdownItem[];
}

export function AnswerReview({ answers }: AnswerReviewProps) {
  return (
    <div className="space-y-6">
      {answers.map((answer, index) => {
        const isCorrect = answer.isCorrect;
        return (
          <Card
            key={answer.questionId}
            className={cn(
              "border-slate-800/80 bg-slate-950/70",
              isCorrect && "border-emerald-500/40",
              !isCorrect && "border-rose-500/40",
            )}
          >
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base text-slate-100">
                  Question {index + 1}
                </CardTitle>
                <CardDescription className="text-slate-200">
                  {answer.questionText}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2 text-sm">
                {isCorrect ? (
                  <span className="inline-flex items-center gap-2 text-emerald-300">
                    <CheckCircle className="h-4 w-4" /> Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-rose-300">
                    <XCircle className="h-4 w-4" /> Incorrect
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-200">
              <p>
                <strong>Your answer:</strong>{" "}
                {answer.selectedAnswerIndex !== null
                  ? formatOption(answer.selectedAnswerIndex, answer.options)
                  : "Unanswered"}
              </p>
              <p className="text-emerald-300">
                <strong>Correct answer:</strong>{" "}
                {formatOption(answer.correctAnswerIndex, answer.options)}
              </p>
              <div className="flex items-start gap-2 rounded-2xl border border-slate-800/70 bg-slate-900/70 p-4 text-xs text-slate-300">
                <Info className="mt-0.5 h-4 w-4 text-sky-300" />
                <p>{answer.solution}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function formatOption(index: number, options: string[]): string {
  const safeIndex = Math.max(0, Math.min(options.length - 1, index));
  const label = String.fromCharCode(65 + safeIndex);
  return `${label}. ${options[safeIndex]}`;
}
