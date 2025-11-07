export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p className="text-xs uppercase tracking-[0.32em] text-slate-500">
          Nimbus Testing Platform
        </p>
        <div className="flex flex-wrap gap-6">
          <span>Serverless infrastructure powered by AWS CDK</span>
          <span>Front-end crafted with Next.js 15 App Router</span>
        </div>
      </div>
    </footer>
  );
}
