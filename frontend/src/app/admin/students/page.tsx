"use client";

import { StudentsTable } from "@/features/admin/StudentsTable";

export default function AdminStudentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Students</h1>
      <div className="mt-6">
        <StudentsTable />
      </div>
    </div>
  );
}
