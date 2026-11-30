// What a screen shows while its data, often an OpenAI answer, is on the way:
// gray blocks the shape of what is coming, and a line saying what is being
// done, so the screen is never left blank.
export function LoadingSkeleton({ message, lines = 3 }: { message: string; lines?: number }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-sm text-zinc-500">
        <span
          aria-hidden
          className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-700 dark:border-t-zinc-300"
        />
        {message}
      </p>
      <div aria-hidden className="flex animate-pulse flex-col gap-3">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
        ))}
      </div>
    </div>
  );
}
