import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { client, unwrap, type Schemas } from "../client";

export type AdminSummary = Schemas["AdminSummary"];
export type PrimitiveAdmin = Schemas["PrimitiveAdmin"];

/** Overview counts (docs/frontend.md §5.10). */
export function useAdminSummary() {
  return useQuery({
    queryKey: ["admin", "summary"],
    queryFn: () => unwrap(client.GET("/api/admin/summary")),
  });
}

/** Every render primitive and its status (docs/frontend.md §5.10). */
export function useAdminPrimitives() {
  return useQuery({
    queryKey: ["admin", "primitives"],
    queryFn: () => unwrap(client.GET("/api/admin/primitives")),
  });
}

/** Enable or retire a primitive, or edit its description, then refresh the list. */
export function useUpdatePrimitive() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: Schemas["PrimitivePatch"] }) =>
      unwrap(
        client.PATCH("/api/admin/primitives/{primitive_id}", {
          params: { path: { primitive_id: id } },
          body,
        }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "primitives"] }),
  });
}
