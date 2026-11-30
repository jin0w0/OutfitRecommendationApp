"use client";

import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";
import { Spinner } from "./loading-skeleton";

// A submit button that cannot be pressed again while its form is being sent
// (e.g. 관심 없어요 while the LLM finds another piece). Meanwhile it shows a
// spinner over its label, which keeps its place so the button stays the same
// size and nothing beside it moves; `pending` is read out to screen readers.
export function PendingButton({
  children,
  pending,
  className = "",
}: {
  children: ReactNode;
  pending: string;
  className?: string;
}) {
  const status = useFormStatus();
  return (
    <>
      <button type="submit" disabled={status.pending} aria-busy={status.pending} className={`relative ${className}`}>
        <span className={status.pending ? "invisible" : undefined}>{children}</span>
        {status.pending && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        )}
      </button>
      <span role="status" className="sr-only">
        {status.pending ? pending : ""}
      </span>
    </>
  );
}
