"use client";

import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useLogout, useMe } from "@/lib/api/hooks/auth";
import { formatDate } from "@/lib/format";

// Who is logged in, when they joined, and log out (docs/frontend.md §5.8). Renders the shared Header
// itself now that the student layout no longer does.
export default function AccountPage() {
  const { data: user } = useMe();
  const logout = useLogout();

  if (!user) return null; // the guard is already redirecting

  return (
    <>
      <Header />
      <main className="flex-1">
        <Container className="py-16">
          <h1 className="text-3xl font-bold tracking-tight">Account</h1>
          <Card className="mt-8 max-w-md p-6">
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Name</dt>
                <dd>{user.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Joined</dt>
                <dd>{formatDate(user.created_at)}</dd>
              </div>
            </dl>
            <Button
              variant="secondary"
              className="mt-6"
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
            >
              {logout.isPending ? "Logging out..." : "Log out"}
            </Button>
          </Card>
        </Container>
      </main>
    </>
  );
}
