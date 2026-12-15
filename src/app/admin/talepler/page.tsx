import React from "react";
import { prisma } from "@/lib/prisma";
import { LeadsTableClient } from "@/components/admin/LeadsTableClient";

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = leads.map((l) => ({
    ...l,
    createdAt: l.createdAt.toISOString(),
  }));

  return <LeadsTableClient initialLeads={serialized} />;
}
