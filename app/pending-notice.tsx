"use client";

import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";
import { LoadingMessage } from "./loading-skeleton";

// Inside a form: while it is being sent, a line saying what is being done in
// place of `children` (the last answer's notice, now out of date). The
// form's PendingButton already reads the wait out to screen readers.
export function PendingNotice({ message, children }: { message: string; children?: ReactNode }) {
  const status = useFormStatus();
  if (!status.pending) return children;
  return (
    <div aria-hidden>
      <LoadingMessage message={message} />
    </div>
  );
}
