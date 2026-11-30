// What a screen shows while its data, often an OpenAI answer, is on the way:
// gray blocks the shape of what is coming, and a line saying what is being
// done, so the screen is never left blank.
export function LoadingSkeleton({ message, lines = 3 }: { message: string; lines?: number }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-3">
      <LoadingMessage message={message} />
      <div aria-hidden className="flex motion-safe:animate-pulse flex-col gap-3">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
        ))}
      </div>
    </div>
  );
}

export function LoadingMessage({ message }: { message: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
      <Spinner className="text-zinc-500 dark:text-zinc-400" />
      {message}
    </p>
  );
}

// A small turning ring in the text color.
export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-4 w-4 shrink-0 motion-safe:animate-spin rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

// A gray block standing in for text or a photo.
export function Bone({ className }: { className: string }) {
  return <span aria-hidden className={`block rounded bg-zinc-100 dark:bg-zinc-800 ${className}`} />;
}
