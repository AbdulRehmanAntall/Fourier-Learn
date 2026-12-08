"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useDeleteStudent, useStudent, useUpdateStudent } from "@/lib/api/hooks/admin";
import { formatDate } from "@/lib/format";

import { ConfirmDialog } from "./ConfirmDialog";

// A student's details, with disable/enable and a delete that requires typing their email
// (docs/frontend.md §5.10).
export function StudentDetail({ id }: { id: number }) {
  const { data: student, isPending, isError, refetch } = useStudent(id);
  const update = useUpdateStudent();
  const remove = useDeleteStudent();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  if (isPending) return <Skeleton className="h-48 w-full max-w-md" />;
  if (isError) return <ErrorState description="We couldn't load this student." onRetry={refetch} />;

  const rows: [string, string][] = [
    ["Name", student.name],
    ["Email", student.email],
    ["Joined", formatDate(student.created_at)],
    ["Last active", student.last_active_at ? formatDate(student.last_active_at) : "never"],
    ["Lessons", String(student.lessons)],
    ["Diagnostic", student.diagnostic_complete ? "Done" : "Not done"],
    ["Status", student.disabled ? "Disabled" : "Active"],
  ];

  return (
    <div>
      <Card className="max-w-md p-6">
        <dl className="space-y-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex gap-2">
          <Button
            variant="secondary"
            onClick={() => update.mutate({ id, disabled: !student.disabled })}
            disabled={update.isPending}
          >
            {student.disabled ? "Enable" : "Disable"}
          </Button>
          <Button variant="ghost" onClick={() => setConfirming(true)}>
            Delete
          </Button>
        </div>
      </Card>

      {confirming && (
        <ConfirmDialog
          title="Delete student"
          message={`This permanently deletes ${student.name}. Type their email to confirm.`}
          confirmLabel="Delete"
          confirmPhrase={student.email}
          pending={remove.isPending}
          onCancel={() => setConfirming(false)}
          onConfirm={() =>
            remove.mutate(id, { onSuccess: () => router.replace("/admin/students") })
          }
        />
      )}
    </div>
  );
}
