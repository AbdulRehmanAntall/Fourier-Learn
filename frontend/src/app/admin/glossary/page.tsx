"use client";

import { GlossaryManager } from "@/features/admin/GlossaryManager";

export default function AdminGlossaryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Glossary</h1>
      <div className="mt-6">
        <GlossaryManager />
      </div>
    </div>
  );
}
