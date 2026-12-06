import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { client, unwrap, type Schemas } from "../client";

export type DiagnosticState = Schemas["DiagnosticState"];
export type CheckItem = Schemas["CheckItem"];

/** The next unanswered diagnostic item and the progress so far. Resumable: the API always returns
 * where the student left off (docs/frontend.md §5.3). */
export function useDiagnostic() {
  return useQuery({
    queryKey: ["diagnostic"],
    queryFn: () => unwrap(client.GET("/api/diagnostic")),
  });
}

/** Submit one answer. The API returns the next item (or complete), with no correctness. On the last
 * answer the student's diagnostic_complete flips, so we refresh `me` to release the other student
 * pages from the guard. */
export function useAnswerDiagnostic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Schemas["DiagnosticAnswer"]) =>
      unwrap(client.POST("/api/diagnostic/answers", { body })),
    onSuccess: (state) => {
      qc.setQueryData(["diagnostic"], state);
      if (state.complete) qc.invalidateQueries({ queryKey: ["me"] });
    },
  });
}
