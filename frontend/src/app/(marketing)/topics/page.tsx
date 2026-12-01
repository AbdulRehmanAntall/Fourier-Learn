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
    <Container className="py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Topics</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        The syllabus areas and concepts FourierLearn covers.
      </p>
      <div className="mt-12">
        <TopicsList />
      </div>
    </Container>
  );
}
