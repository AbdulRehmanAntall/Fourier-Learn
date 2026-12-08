"use client";

import { PrimitivesTable } from "@/features/admin/PrimitivesTable";

// Primitives admin page. New primitive code arrives through a reviewed pull request and must pass
// the validation harness, so it cannot be uploaded here (docs/frontend.md §5.10).
export default function AdminPrimitivesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Primitives</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        New primitive code arrives through a pull request and must pass the validation harness, so
        it cannot be uploaded here. You can enable or retire a primitive and edit its description.
      </p>
      <div className="mt-6">
        <PrimitivesTable />
      </div>
    </div>
  );
}
