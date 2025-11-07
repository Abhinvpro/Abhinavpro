import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "outline";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  default: "bg-sky-500/20 text-sky-200 border border-sky-400/40",
  success: "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40",
  warning: "bg-amber-500/20 text-amber-200 border border-amber-400/40",
  danger: "bg-rose-500/20 text-rose-200 border border-rose-400/40",
  outline: "border border-slate-700/70 text-slate-200",
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, children, variant = "default", ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.18em]",
        VARIANT_STYLES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  ),
);

Badge.displayName = "Badge";

export { Badge };
