"use client";

import { useTopics } from "@/lib/api/hooks/topics";

// A dropdown of every concept, grouped by topic area, from GET /api/topics. Used both to filter a
// list (allowEmpty) and to pick a concept in a form.
export function ConceptSelect({
  value,
  onChange,
  allowEmpty = false,
}: {
  value: number | null;
  onChange: (id: number | null) => void;
  allowEmpty?: boolean;
}) {
  const { data } = useTopics();
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
      className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <option value="">{allowEmpty ? "All concepts" : "Select a concept"}</option>
      {data?.map((area) => (
        <optgroup key={area.topic_area} label={area.topic_area}>
          {area.concepts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
