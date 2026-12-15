import React from "react";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  return (
    <AdminShell adminName={session?.name || "Yönetici"}>{children}</AdminShell>
  );
}
