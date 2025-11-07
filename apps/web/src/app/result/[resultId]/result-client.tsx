"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getResultDetails } from "@/lib/api";
import type { ResultDetail } from "@/lib/types";
import { ScoreSummary } from "@/components/result/score-summary";
import { AnswerReview } from "@/components/result/answer-review";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ResultClientProps {
  resultId: string;
}

type ResultState = "loading" | "ready" | "missing";

export default function ResultClient({ resultId }: ResultClientProps) {
  const router = useRouter();
  const [state, setState] = useState<ResultState>("loading");
  const [result, setResult] = useState<ResultDetail | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchResult() {
      const response = await getResultDetails(resultId);
      if (cancelled) return;

      if (!response) {
        setState("missing");
        return;
      }

      setResult(response);
      setState("ready");
    }

    fetchResult();

    return () => {
      cancelled = true;
    };
  }, [resultId]);

  if (state === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-300">
        Retrieving your score report...
      </div>
    );
  }

  if (state === "missing" || !result) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="max-w-lg border-rose-500/40 bg-rose-500/10 p-6 text-center text-sm text-rose-200">
          <CardContent>
            <p>We couldn&rsquo;t locate that result. It may have expired or been removed.</p>
            <Button className="mt-6" onClick={() => router.replace("/dashboard")}>Return to dashboard</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 sm:px-10 lg:px-16">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={() => router.replace("/dashboard")}>Go to dashboard</Button>
      </div>
      <ScoreSummary result={result} />
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-slate-100">
          Answer review
        </h2>
        <AnswerReview answers={result.answers} />
      </section>
    </div>
  );
}
