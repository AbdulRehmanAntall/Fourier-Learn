import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { client, unwrap, type Schemas } from "../client";

export type AdminSummary = Schemas["AdminSummary"];
export type PrimitiveAdmin = Schemas["PrimitiveAdmin"];
export type StudentAdmin = Schemas["StudentAdmin"];
export type RenderJob = Schemas["RenderJob"];
export type RenderJobStatus = "queued" | "rendering" | "ready" | "failed";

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

/** A page of students, filtered by an optional search (docs/frontend.md §5.10). keepPreviousData
 * keeps the current page on screen while the next loads, so paging does not flash. */
export function useStudents(page: number, search: string) {
  return useQuery({
    queryKey: ["admin", "students", page, search],
    queryFn: () =>
      unwrap(
        client.GET("/api/admin/students", {
          params: { query: { page, page_size: 20, search: search || undefined } },
        }),
      ),
    placeholderData: keepPreviousData,
  });
}

export function useStudent(id: number) {
  return useQuery({
    queryKey: ["admin", "students", "detail", id],
    queryFn: () =>
      unwrap(
        client.GET("/api/admin/students/{student_id}", { params: { path: { student_id: id } } }),
      ),
  });
}

export function useUpdateStudent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, disabled }: { id: number; disabled: boolean }) =>
      unwrap(
        client.PATCH("/api/admin/students/{student_id}", {
          params: { path: { student_id: id } },
          body: { disabled },
        }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "students"] }),
  });
}

export function useDeleteStudent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) =>
      unwrap(
        client.DELETE("/api/admin/students/{student_id}", { params: { path: { student_id: id } } }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "students"] }),
  });
}

/** A page of render jobs, filtered by an optional status (docs/frontend.md §5.10). */
export function useRenderJobs(page: number, status: RenderJobStatus | "") {
  return useQuery({
    queryKey: ["admin", "render-jobs", page, status],
    queryFn: () =>
      unwrap(
        client.GET("/api/admin/render-jobs", {
          params: { query: { page, page_size: 20, status: status || undefined } },
        }),
      ),
    placeholderData: keepPreviousData,
  });
}

export function useRenderJob(id: number) {
  return useQuery({
    queryKey: ["admin", "render-jobs", "detail", id],
    queryFn: () =>
      unwrap(client.GET("/api/admin/render-jobs/{job_id}", { params: { path: { job_id: id } } })),
  });
}

export type GlossaryEntry = Schemas["GlossaryEntry"];
export type CheckQuestion = Schemas["CheckQuestion"];

/** A page of glossary terms, filtered by an optional search and concept (docs/frontend.md §5.10). */
export function useGlossary(page: number, search: string, conceptId: number | null) {
  return useQuery({
    queryKey: ["admin", "glossary", page, search, conceptId],
    queryFn: () =>
      unwrap(
        client.GET("/api/admin/glossary", {
          params: {
            query: {
              page,
              page_size: 20,
              search: search || undefined,
              concept_id: conceptId ?? undefined,
            },
          },
        }),
      ),
    placeholderData: keepPreviousData,
  });
}

export function useCreateGlossary() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Schemas["GlossaryCreate"]) =>
      unwrap(client.POST("/api/admin/glossary", { body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "glossary"] }),
  });
}

export function useUpdateGlossary() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: Schemas["GlossaryPatch"] }) =>
      unwrap(
        client.PATCH("/api/admin/glossary/{term_id}", { params: { path: { term_id: id } }, body }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "glossary"] }),
  });
}

export function useDeleteGlossary() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) =>
      unwrap(client.DELETE("/api/admin/glossary/{term_id}", { params: { path: { term_id: id } } })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "glossary"] }),
  });
}

/** A page of check questions, filtered by an optional concept (docs/frontend.md §5.10). */
export function useCheckQuestions(page: number, conceptId: number | null) {
  return useQuery({
    queryKey: ["admin", "check-questions", page, conceptId],
    queryFn: () =>
      unwrap(
        client.GET("/api/admin/check-questions", {
          params: { query: { page, page_size: 20, concept_id: conceptId ?? undefined } },
        }),
      ),
    placeholderData: keepPreviousData,
  });
}

export function useCreateCheckQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Schemas["CheckQuestionCreate"]) =>
      unwrap(client.POST("/api/admin/check-questions", { body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "check-questions"] }),
  });
}

export function useUpdateCheckQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: Schemas["CheckQuestionPatch"] }) =>
      unwrap(
        client.PATCH("/api/admin/check-questions/{item_id}", {
          params: { path: { item_id: id } },
          body,
        }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "check-questions"] }),
  });
}

export function useDeleteCheckQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) =>
      unwrap(
        client.DELETE("/api/admin/check-questions/{item_id}", {
          params: { path: { item_id: id } },
        }),
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "check-questions"] }),
  });
}
