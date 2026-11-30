import { useQuery } from "@tanstack/react-query";

import { client, unwrap } from "../client";

export type DemoVariant = { cacheKey: string; video: string; primitives: string[] };

/** A ready fixture module to show on the landing page. There is no curated demo endpoint yet, so
 * in Phase 2 we borrow the first rendered variant from the dev endpoint (the dev viewer uses the
 * same source). Returns null when nothing is rendered yet, so the Demo section simply hides —
 * never an error, since the demo is optional. */
export function useDemoVariant() {
  return useQuery<DemoVariant | null>({
    queryKey: ["demo-variant"],
    retry: false,
    staleTime: Infinity,
    queryFn: async () => {
      const variants = await unwrap(client.GET("/api/dev/variants"));
      const ready = variants.find((v) => v.duration_s !== null) ?? variants[0];
      if (!ready) return null;

      const manifest = await unwrap(
        client.GET("/api/variants/{cache_key}/manifest", {
          params: { path: { cache_key: ready.cache_key } },
        }),
      );
      if (!manifest.module_video) return null;

      return {
        cacheKey: manifest.cache_key,
        video: manifest.module_video,
        primitives: ready.primitives,
      };
    },
  });
}
