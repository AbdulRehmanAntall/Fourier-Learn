import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { TopicsList } from "@/features/topics/TopicsList";

export const metadata: Metadata = {
  title: "Topics · FourierLearn",
  description: "The syllabus areas and concepts FourierLearn covers.",
};

// The public topics page at "/topics" (docs/frontend.md §5.9). It renders the shared Header and
// Footer itself now that the marketing layout no longer does (the landing page carries its own). The
// topics page is not part of the Prompt 2 redesign, so its chrome and content are unchanged.

export default function TopicsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Container className="py-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Topics</h1>
          <p className="mt-3 text-lg text-muted-foreground">
            The syllabus areas and concepts FourierLearn covers.
          </p>
          <div className="mt-12">
            <TopicsList />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
