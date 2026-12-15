import React from "react";
import { prisma } from "@/lib/prisma";
import { Card, Tag } from "antd";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const [projectCount, totalLeads, newLeads, wonLeads, recentLeads] =
    await Promise.all([
      prisma.project.count(),
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "NEW" } }),
      prisma.lead.count({ where: { status: "WON" } }),
      prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    ]);

  const stats = [
    {
      label: "Yayındaki Demo / Proje",
      value: projectCount,
      accent: "text-blue-700",
    },
    { label: "Yeni Teklif Talebi", value: newLeads, accent: "text-amber-600" },
    {
      label: "Toplam Müşteri Talebi",
      value: totalLeads,
      accent: "text-slate-900",
    },
    {
      label: "Onaylanan Proje (Won)",
      value: wonLeads,
      accent: "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Yönetim Özeti</h1>
        <p className="text-slate-500 text-sm mt-1">
          Orion Development vitrini ve müşteri taleplerinin anlık durumu
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item) => (
          <Card key={item.label} className="border-slate-200/80">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {item.label}
            </p>
            <p className={`text-3xl font-extrabold mt-2 ${item.accent}`}>
              {item.value}
            </p>
          </Card>
        ))}
      </div>

      <Card
        title="Son Gelen Teklif Talepleri"
        extra={
          <Link
            href="/admin/talepler"
            className="text-blue-600 text-sm font-medium"
          >
            Tümünü Yönet →
          </Link>
        }
      >
        {recentLeads.length === 0 ? (
          <p className="text-slate-500 text-sm">
            Henüz gelen bir teklif talebi bulunmuyor.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {lead.fullName}{" "}
                    {lead.companyName && (
                      <span className="text-slate-400 font-normal">
                        ({lead.companyName})
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lead.serviceType} • {lead.phone} • {lead.email}
                  </p>
                </div>
                <Tag
                  color={
                    lead.status === "NEW"
                      ? "gold"
                      : lead.status === "WON"
                        ? "green"
                        : "blue"
                  }
                >
                  {lead.status}
                </Tag>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
