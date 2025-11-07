import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  TimerReset,
  BarChart3,
  ServerCog,
  Layers3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const featureCards = [
  {
    title: "Secure Cognito onboarding",
    description:
      "Managed authentication flows with verified email signup, password resets, and token-based sessions.",
    icon: ShieldCheck,
  },
  {
    title: "Timed, focused assessments",
    description:
      "Lightning-fast navigation, a distraction-free workspace, and automated timers keep students on pace.",
    icon: TimerReset,
  },
  {
    title: "Instant scoring & reviews",
    description:
      "Submit once and instantly review outcomes, question feedback, and scoring analytics for every attempt.",
    icon: BarChart3,
  },
  {
    title: "Serverless scale on AWS",
    description:
      "API Gateway, Lambda, and DynamoDB power an ultra-resilient backend that flexes for exam-day spikes.",
    icon: ServerCog,
  },
];

const architectureHighlights = [
  {
    title: "Next.js App Router",
    body:
      "App Router pages offer a hybrid server/client experience with streaming and built-in data caching for lightning-fast UX.",
  },
  {
    title: "API Gateway + Lambda",
    body:
      "Single-purpose functions own every route, enforcing least-privilege IAM and letting the platform scale to zero when idle.",
  },
  {
    title: "DynamoDB data model",
    body:
      "Purpose-built tables for users, tests, and results keep read/write latency low while enabling flexible analytics flows.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,116,144,0.25),_transparent_60%)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-24 sm:px-10 lg:px-16">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_minmax(0,_0.85fr)]">
          <div className="space-y-8">
            <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.28em] text-sky-300">
              MVP Ready
            </span>
            <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Launch a high-performance online testing platform in weeks, not
              months.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              Nimbus Testing Platform pairs a modern Next.js client with an AWS
              serverless backbone so students can sign in, take timed
              assessments, and review results instantly—no infrastructure
              babysitting required.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/signup">
                  Get started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/dashboard">View a sample dashboard</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -translate-y-12 rounded-3xl bg-gradient-to-br from-sky-500/20 via-purple-500/10 to-transparent blur-3xl" />
            <Card className="relative border-sky-500/30 bg-slate-900/60 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-lg">
                  Testing Day Snapshot
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-sm text-slate-300">
                <div>
                  <p className="font-semibold text-slate-100">Concurrent users</p>
                  <p className="text-2xl font-bold text-sky-400">12,842</p>
                  <p className="text-xs text-slate-400">
                    Auto-scales with Lambda concurrency & DynamoDB on-demand
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-sky-500/20 bg-slate-900/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Average latency
                    </p>
                    <p className="text-xl font-semibold text-emerald-400">38ms</p>
                  </div>
                  <div className="rounded-xl border border-sky-500/20 bg-slate-900/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Success rate
                    </p>
                    <p className="text-xl font-semibold text-sky-400">99.99%</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  Built with observability hooks for CloudWatch metrics, so ops
                  teams stay ahead of exam day demand.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex items-center justify-between gap-8">
            <h2 className="text-3xl font-semibold text-slate-100">Key capabilities</h2>
            <span className="hidden text-sm text-slate-400 sm:inline">
              Designed for academic programs and competitive exam prep
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featureCards.map((feature) => (
              <Card
                key={feature.title}
                className="border-sky-500/20 bg-slate-900/60 backdrop-blur"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-slate-50">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-semibold text-slate-100">
              Cloud-native architecture blueprint
            </h2>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-sm text-sky-200">
              <Layers3 className="h-4 w-4" />
              Fully automated deployments
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {architectureHighlights.map((item) => (
              <Card
                key={item.title}
                className="border-transparent bg-slate-900/50 shadow-[0_0_0_1px_rgba(56,189,248,0.2)]"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-50">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-900/70 to-slate-950 p-10 text-center shadow-lg">
          <h2 className="text-balance text-3xl font-semibold text-slate-100 sm:text-4xl">
            Ready to deliver a modern testing experience?
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Ship the MVP with authentication, dashboards, timed exams, and
            analytics—then evolve with confidence on a rock-solid serverless
            foundation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/signup">Launch the MVP</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
