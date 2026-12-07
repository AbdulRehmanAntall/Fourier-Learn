"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/primitives", label: "Primitives" },
  { href: "/admin/glossary", label: "Glossary" },
  { href: "/admin/check-questions", label: "Check questions" },
  { href: "/admin/render-jobs", label: "Render jobs" },
  { href: "/admin/students", label: "Students" },
];

// The admin nav. Overview matches exactly; the others match by prefix so detail pages stay active.
export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-48 shrink-0 md:block">
      <nav className="space-y-1">
        {LINKS.map((link) => {
          const active =
            link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active
                  ? "bg-accent-muted font-medium text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
