import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { TopicsList } from "@/features/topics/TopicsList";

export const metadata: Metadata = {
  title: "Topics · FourierLearn",
  description: "The syllabus areas and concepts FourierLearn covers.",
};

// The public topics page at "/topics" (docs/frontend.md §5.9).

export default function TopicsPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">Topics</h1>
      <p className="mt-2 text-muted-foreground">
        The syllabus areas and concepts FourierLearn covers.
      </p>
      <div className="mt-10">
        <TopicsList />
      </div>
    </Container>
  );
}
