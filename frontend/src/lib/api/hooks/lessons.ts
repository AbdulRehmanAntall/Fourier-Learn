import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { client, unwrap, type Schemas } from "../client";

export type LessonSummary = Schemas["LessonSummary"];
export type OutOfScope = Schemas["OutOfScope"];

/** The student's lessons, newest first (docs/frontend.md §5.4 recent, §5.7 history). */
export function useLessons() {
  return useQuery({
    queryKey: ["lessons"],
    queryFn: () => unwrap(client.GET("/api/lessons")),
  });
}

/** Ask a question. The backend decides scope and returns either a created lesson to open, or an
 * out-of-scope reply with nearer concepts (docs/frontend.md §5.4). The frontend never judges scope
 * itself (rule 1). */
export function useCreateLesson() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (query_text: string) =>
      unwrap(client.POST("/api/lessons", { body: { query_text } })),
    onSuccess: (result) => {
      if (result.status === "created") qc.invalidateQueries({ queryKey: ["lessons"] });
    },
  });
}
