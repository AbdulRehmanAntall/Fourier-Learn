"use client";

import { useTopics } from "@/lib/api/hooks/topics";

/** Returns a lookup from a concept id to its name, for showing which concept a row belongs to. */
export function useConceptName() {
  const { data } = useTopics();
  const map = new Map<number, string>();
  for (const area of data ?? []) for (const c of area.concepts) map.set(c.id, c.name);
  return (id: number) => map.get(id) ?? `Concept ${id}`;
}
