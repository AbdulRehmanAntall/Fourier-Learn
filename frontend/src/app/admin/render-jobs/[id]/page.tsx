"use client";

import { useParams } from "next/navigation";

import { RenderJobDetailView } from "@/features/admin/RenderJobDetailView";

export default function AdminRenderJobDetailPage() {
  const params = useParams<{ id: string }>();
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Render job #{params.id}</h1>
      <div className="mt-6">
        <RenderJobDetailView id={Number(params.id)} />
      </div>
    </div>
  );
}
