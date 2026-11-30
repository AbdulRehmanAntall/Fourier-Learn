import { useQuery } from "@tanstack/react-query";

import { client, unwrap } from "../client";

/** The supported syllabus topic areas and their concepts. Public: the landing page and the topics
 * page list them (docs/frontend.md §5.1, §5.9). */
export function useTopics() {
  return useQuery({
    queryKey: ["topics"],
    queryFn: () => unwrap(client.GET("/api/topics")),
  });
}
