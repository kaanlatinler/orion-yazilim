import React from "react";
import { prisma } from "@/lib/prisma";
import { SettingsFormClient } from "@/components/admin/SettingsFormClient";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  return <SettingsFormClient initialData={settings} />;
}
