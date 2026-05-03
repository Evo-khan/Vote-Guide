export function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-48 animate-pulse rounded-3xl bg-slate-200 dark:bg-white/10 md:col-span-2" />
        <div className="h-48 animate-pulse rounded-3xl bg-slate-200 dark:bg-white/10" />
        <div className="h-32 animate-pulse rounded-3xl bg-slate-200 dark:bg-white/10" />
        <div className="h-32 animate-pulse rounded-3xl bg-slate-200 dark:bg-white/10" />
        <div className="h-32 animate-pulse rounded-3xl bg-slate-200 dark:bg-white/10" />
      </div>
    </div>
  );
}
