"use client";

import { Fragment } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Question } from "@/lib/types";
import { cn } from "@/lib/utils";

interface QuestionProps {
  question: Question;
  index: number;
  selectedAnswerIndex: number | null;
  onSelect: (index: number) => void;
}

export function QuestionView({
  question,
  selectedAnswerIndex,
  onSelect,
  index,
}: QuestionProps) {
  return (
    <Card className="border-slate-800/80 bg-slate-950/70">
      <CardHeader className="space-y-3">
        <CardTitle className="text-base font-semibold text-slate-100">
          Question {index + 1}
        </CardTitle>
        <CardDescription className="text-slate-200">
          {question.questionText}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, optionIndex) => {
          const isSelected = optionIndex === selectedAnswerIndex;

          return (
            <Fragment key={optionIndex}>
              <button
                type="button"
                className={cn(
                  "w-full rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 text-left text-sm transition",
                  isSelected &&
                    "border-sky-500/50 bg-sky-500/10 text-sky-100 shadow-[0_0_0_1px_rgba(56,189,248,0.4)]",
                  !isSelected && "hover:border-slate-700 hover:bg-slate-900",
                )}
                onClick={() => onSelect(optionIndex)}
              >
                <span className="font-medium text-slate-100">
                  {String.fromCharCode(65 + optionIndex)}.
                </span>{" "}
                <span className="text-slate-200">{option}</span>
              </button>
            </Fragment>
          );
        })}
      </CardContent>
    </Card>
  );
}
