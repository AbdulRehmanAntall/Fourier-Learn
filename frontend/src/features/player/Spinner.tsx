"use client";

import { useEffect, useState } from "react";

// Small shared player helpers: the spinning loader and an elapsed-seconds counter, used by the
// building / preparing-next / I'm lost states.

export function Spinner({ className = "size-10" }: { className?: string }) {
  return (
    <span
      role="presentation"
      className={`${className} animate-spin rounded-full border-4 border-current/20 border-t-current motion-reduce:animate-none`}
    />
  );
}

export function useElapsedSeconds() {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const started = performance.now();
    const timer = setInterval(
      () => setElapsed(Math.floor((performance.now() - started) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  return elapsed;
}
