import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { ApiError, client, unwrap, type Schemas } from "../client";

export type User = Schemas["User"];

/** The logged-in user, or null when nobody is logged in. `GET /api/auth/me` answers 401 as part of
 * its normal job, and the client does not redirect on the auth paths, so we turn that 401 into
 * null (docs/frontend.md §5.2). */
export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      try {
        return await unwrap(client.GET("/api/auth/me"));
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
  });
}

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Schemas["LoginRequest"]) => unwrap(client.POST("/api/auth/login", { body })),
    onSuccess: (user) => qc.setQueryData(["me"], user),
  });
}

export function useRegister() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Schemas["RegisterRequest"]) =>
      unwrap(client.POST("/api/auth/register", { body })),
    onSuccess: (user) => qc.setQueryData(["me"], user),
  });
}

/** Logs out, drops every cached query for the old session, then goes home (docs/frontend.md §5.2). */
export function useLogout() {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: () => unwrap(client.POST("/api/auth/logout")),
    onSuccess: () => {
      qc.clear();
      router.push("/");
    },
  });
}
