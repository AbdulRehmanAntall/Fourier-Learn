"use client";

import { useSyncExternalStore } from "react";

import { useMe } from "@/lib/api/hooks/auth";

// "Good morning / afternoon / evening, {first name}" (PROMPTS.md Prompt 4). The time-of-day word is
// computed on the client only (via useSyncExternalStore: server snapshot "evening", client snapshot
// the real time) so server and client markup match and there is no hydration flash.

const subscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

function greetingWord(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function Greeting() {
  const isClient = useIsClient();
  const { data: user } = useMe();

  const firstName = user?.name?.trim().split(/\s+/)[0] ?? "";
  const word = isClient ? greetingWord(new Date().getHours()) : "Good evening";

  return (
    <p className="text-[15px] font-medium text-ink-soft">
      {word}
      {firstName ? `, ${firstName}` : ""}
    </p>
  );
}
