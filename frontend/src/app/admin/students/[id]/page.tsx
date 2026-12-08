"use client";

import { useParams } from "next/navigation";

import { StudentDetail } from "@/features/admin/StudentDetail";

export default function AdminStudentDetailPage() {
  const params = useParams<{ id: string }>();
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Student</h1>
      <div className="mt-6">
        <StudentDetail id={Number(params.id)} />
      </div>
    </div>
  );
}
