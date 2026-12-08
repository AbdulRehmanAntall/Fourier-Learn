"use client";

import { RenderJobsTable } from "@/features/admin/RenderJobsTable";

export default function AdminRenderJobsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Render jobs</h1>
      <div className="mt-6">
        <RenderJobsTable />
      </div>
    </div>
  );
}
