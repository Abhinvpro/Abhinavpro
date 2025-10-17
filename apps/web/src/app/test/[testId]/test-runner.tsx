"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Flag, Loader2, Send, ChevronLeft, ChevronRight } from "lucide-react";
import { getTestDetail, submitTest } from "@/lib/api";
import type { TestDetail } from "@/lib/types";
import { useAuth } from "@/providers/auth-provider";
import { QuestionView } from "@/components/test/question";
import { QuestionPalette } from "@/components/test/question-palette";
import { Timer } from "@/components/test/timer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface TestRunnerProps {
  testId: string;
}

type AnswerRecord = Record<string, number | null>;

type TestState = "loading" | "ready" | "error";

export function TestRunner({ testId }: TestRunnerProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [test, setTest] = useState<TestDetail | null>(null);
  const [status, setStatus] = useState<TestState>("loading");
  const [answers, setAnswers] = useState<AnswerRecord>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [markedQuestions, setMarkedQuestions] = useState<Set<string>>(new Set());
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoSubmitted, setAutoSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTest() {
      try {
        setStatus("loading");
        const result = await getTestDetail(testId);
        if (cancelled) return;

        if (!result) {
          setStatus("error");
          setError("We couldn't find that assessment");
          return;
        }

        const initialAnswers: AnswerRecord = {};
        result.questions.forEach((question) => {
          initialAnswers[question.questionId] = null;
        });

        setTest(result);
        setAnswers(initialAnswers);
        setRemainingSeconds(result.durationInMinutes * 60);
        setStatus("ready");
      } catch (err) {
        console.error(err);
        setStatus("error");
        setError("An unexpected error occurred while loading the test.");
      }
    }

    loadTest();

    return () => {
      cancelled = true;
    };
  }, [testId]);

  useEffect(() => {
    if (!test || remainingSeconds === null) {
      return;
    }

    if (remainingSeconds <= 0) {
      return;
    }

    const interval = window.setInterval(() => {
      setRemainingSeconds((seconds) => {
        if (seconds === null) return seconds;
        return Math.max(0, seconds - 1);
      });
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [test, remainingSeconds]);

  useEffect(() => {
    if (remainingSeconds === 0 && test && !isSubmitting && !autoSubmitted) {
      setAutoSubmitted(true);
      void handleSubmit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, test, isSubmitting, autoSubmitted]);

  const answered = useMemo(() => {
    return new Set(
      Object.entries(answers)
        .filter(([, value]) => value !== null)
        .map(([questionId]) => questionId),
    );
  }, [answers]);

  const currentQuestion = test?.questions[currentIndex];

  const handleSelect = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const goToQuestion = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleMarked = (questionId: string) => {
    setMarkedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleSubmit = async (auto = false) => {
    if (!test || !user) {
      router.replace("/login");
      return;
    }

    if (!auto && !window.confirm("Submit your answers?")) {
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await submitTest({
        testId: test.testId,
        userId: user.id,
        answers,
      });

      router.replace(`/result/${result.resultId}`);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Unable to submit the assessment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "loading" || !test || !currentQuestion) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading assessment...
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="max-w-lg border-rose-500/40 bg-rose-500/10 p-6 text-center text-sm text-rose-200">
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalSeconds = test.durationInMinutes * 60;
  const isMarked = markedQuestions.has(currentQuestion.questionId);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:px-10 lg:px-16">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)]">
        <div className="space-y-4">
          {remainingSeconds !== null ? (
            <Timer remainingSeconds={remainingSeconds} totalSeconds={totalSeconds} />
          ) : null}
          <QuestionView
            question={currentQuestion}
            index={currentIndex}
            selectedAnswerIndex={answers[currentQuestion.questionId]}
            onSelect={(optionIndex) => handleSelect(currentQuestion.questionId, optionIndex)}
          />
        </div>
        <div className="space-y-4">
          <QuestionPalette
            questions={test.questions.map((question, index) => ({
              questionId: question.questionId,
              index,
            }))}
            currentQuestionId={currentQuestion.questionId}
            answered={answered}
            marked={markedQuestions}
            onNavigate={goToQuestion}
          />
          <Card className="border-slate-800/80 bg-slate-950/70">
            <CardContent className="flex flex-wrap items-center gap-3 py-5">
              <Button
                variant={isMarked ? "secondary" : "ghost"}
                onClick={() => toggleMarked(currentQuestion.questionId)}
              >
                <Flag className="mr-2 h-4 w-4" />
                {isMarked ? "Unmark" : "Mark for review"}
              </Button>
              <div className="ml-auto flex gap-2">
                <Button
                  variant="ghost"
                  onClick={() => goToQuestion(Math.max(0, currentIndex - 1))}
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="ghost"
                  onClick={() =>
                    goToQuestion(
                      Math.min(test.questions.length - 1, currentIndex + 1),
                    )
                  }
                  disabled={currentIndex === test.questions.length - 1}
                >
                  Next
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
                <Button onClick={() => handleSubmit()} disabled={isSubmitting}>
                  <Send className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Submitting" : "Submit"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      {error ? (
        <p className="text-sm text-rose-300">{error}</p>
      ) : null}
    </div>
  );
}
