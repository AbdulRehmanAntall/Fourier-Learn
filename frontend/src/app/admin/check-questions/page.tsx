"use client";

import { CheckQuestionsManager } from "@/features/admin/CheckQuestionsManager";

export default function AdminCheckQuestionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Check questions</h1>
      <div className="mt-6">
        <CheckQuestionsManager />
      </div>
    </div>
  );
}
