import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { AdminSidebar } from "@/features/admin/AdminSidebar";
import { RequireAuth } from "@/features/auth/RequireAuth";

// The admin area: admin-only guard, the shared header, and a sidebar beside the content
// (docs/frontend.md §5.10). Non-admins are sent to /home by the guard.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth adminOnly>
      <Header />
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-6 py-10">
        <AdminSidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </RequireAuth>
  );
}
