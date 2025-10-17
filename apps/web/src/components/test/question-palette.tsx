"use client";

import { cn } from "@/lib/utils";

interface PaletteItem {
  questionId: string;
  index: number;
}

interface QuestionPaletteProps {
  questions: PaletteItem[];
  currentQuestionId: string;
  answered: Set<string>;
  marked: Set<string>;
  onNavigate: (index: number) => void;
}

export function QuestionPalette({
  questions,
  currentQuestionId,
  answered,
  marked,
  onNavigate,
}: QuestionPaletteProps) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
      <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
        <span>Question palette</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded-full bg-sky-400/80" />
            Answered
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            Marked
          </span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {questions.map((item) => {
          const isCurrent = item.questionId === currentQuestionId;
          const isMarked = marked.has(item.questionId);
          const isAnswered = answered.has(item.questionId);

          return (
            <button
              key={item.questionId}
              type="button"
              onClick={() => onNavigate(item.index)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition",
                isCurrent && "border-sky-400 bg-sky-500/10 text-sky-100",
                isMarked && !isCurrent &&
                  "border-amber-400 bg-amber-500/10 text-amber-200",
                isAnswered && !isCurrent && !isMarked &&
                  "border-sky-500/40 bg-sky-500/10 text-sky-100",
                !isAnswered && !isMarked && !isCurrent &&
                  "border-slate-800/80 text-slate-300 hover:border-slate-700",
              )}
            >
              {item.index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
