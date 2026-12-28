export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="shell flex min-h-[60vh] flex-col justify-center py-16"
    >
      <span className="sr-only">Loading SkillSwap…</span>
      <div aria-hidden="true" className="animate-pulse space-y-6">
        <div className="h-6 w-48 rounded-full bg-brand/10" />
        <div className="h-16 max-w-2xl rounded-2xl bg-brand/10 sm:h-20" />
        <div className="h-16 max-w-xl rounded-2xl bg-brand/8" />
        <div className="flex gap-3 pt-2">
          <div className="h-12 w-36 rounded-full bg-brand/12" />
          <div className="h-12 w-36 rounded-full bg-brand/8" />
        </div>
      </div>
    </div>
  );
}
