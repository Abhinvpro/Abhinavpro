"use client";

import { Timer as TimerIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimerProps {
  remainingSeconds: number;
  totalSeconds: number;
}

export function Timer({ remainingSeconds, totalSeconds }: TimerProps) {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const progress = Math.max(0, Math.min(1, remainingSeconds / totalSeconds));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
      <div
        className="absolute inset-0 -z-10 bg-sky-500/10"
        style={{ transform: `scaleX(${progress})`, transformOrigin: "left" }}
      />
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-sm text-slate-300">
          <TimerIcon
            className={cn("h-4 w-4", progress < 0.2 && "text-rose-400")}
          />
          <span>Remaining time</span>
        </div>
        <span className={cn("text-lg font-semibold", progress < 0.2 && "text-rose-400")}
        >
          {minutes.toString().padStart(2, "0")}:{seconds
            .toString()
            .padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
