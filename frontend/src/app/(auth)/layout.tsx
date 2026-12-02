import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";

// The login and register pages share the public header and a centered main area.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col px-6">{children}</main>
    </>
  );
}
