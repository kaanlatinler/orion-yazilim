"use client";

import React, { useState } from "react";
import {
  Table,
  Tag,
  Select,
  Drawer,
  Input,
  Button,
  Space,
  Popconfirm,
  App,
} from "antd";
import {
  WhatsAppOutlined,
  FileTextOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

interface LeadItem {
  id: number;
  fullName: string;
  companyName: string | null;
  email: string;
  phone: string;
  serviceType: string;
  budgetRange: string | null;
  message: string;
  status: string;
  notes: string | null;
  createdAt: string;
}

const statusOptions = [
  { label: "Yeni Talep", value: "NEW", color: "gold" },
  { label: "Görüşüldü", value: "CONTACTED", color: "blue" },
  { label: "Teklif İletildi", value: "PROPOSAL_SENT", color: "purple" },
  { label: "Anlaşıldı (Won)", value: "WON", color: "green" },
  { label: "Arşiv", value: "ARCHIVED", color: "default" },
];

export function LeadsTableClient({
  initialLeads,
}: {
  initialLeads: LeadItem[];
}) {
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [activeLead, setActiveLead] = useState<LeadItem | null>(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const { message } = App.useApp();

  const updateLead = async (
    id: number,
    payload: { status?: string; notes?: string },
  ) => {
    setSaving(true);
    try {
      const target = leads.find((l) => l.id === id);
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: payload.status ?? target?.status,
          notes: payload.notes ?? target?.notes,
        }),
      });
      if (!res.ok) throw new Error();

      setLeads((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: payload.status ?? item.status,
                notes: payload.notes ?? item.notes,
              }
            : item,
        ),
      );
      message.success("Talep güncellendi.");
    } catch {
      message.error("Güncelleme başarısız.");
    } finally {
      setSaving(false);
    }
  };

  const deleteLead = async (id: number) => {
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      message.success("Talep silindi.");
    }
  };

  const columns = [
    {
      title: "Müşteri / Firma",
      dataIndex: "fullName",
      render: (name: string, record: LeadItem) => (
        <div>
          <p className="font-semibold text-slate-900 m-0">{name}</p>
          <span className="text-xs text-slate-500">
            {record.companyName || "Bireysel"} • {record.phone}
          </span>
        </div>
      ),
    },
    {
      title: "Hizmet & Bütçe",
      dataIndex: "serviceType",
      render: (service: string, record: LeadItem) => (
        <div>
          <Tag color="geekblue">{service}</Tag>
          {record.budgetRange && (
            <span className="text-xs text-slate-500">{record.budgetRange}</span>
          )}
        </div>
      ),
    },
    {
      title: "Süreç Durumu",
      dataIndex: "status",
      width: 180,
      render: (status: string, record: LeadItem) => (
        <Select
          value={status}
          size="small"
          className="w-40"
          onChange={(val) => updateLead(record.id, { status: val })}
          options={statusOptions.map((s) => ({
            label: s.label,
            value: s.value,
          }))}
        />
      ),
    },
    {
      title: "Tarih",
      dataIndex: "createdAt",
      render: (date: string) => new Date(date).toLocaleDateString("tr-TR"),
    },
    {
      title: "İşlem",
      key: "actions",
      render: (_: unknown, record: LeadItem) => {
        const cleanPhone = record.phone.replace(/\D/g, "");
        const waPhone = cleanPhone.startsWith("0")
          ? `9${cleanPhone}`
          : cleanPhone;

        return (
          <Space>
            <Button
              size="small"
              icon={<FileTextOutlined />}
              onClick={() => {
                setActiveLead(record);
                setNotes(record.notes || "");
              }}
            >
              Detay & Not
            </Button>
            <a
              href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                `Merhaba ${record.fullName}, Orion Development üzerinden ilettiğiniz "${record.serviceType}" talebinizle ilgili ulaşıyorum.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="small"
                icon={<WhatsAppOutlined />}
                className="text-emerald-600 border-emerald-200"
              />
            </a>
            <Popconfirm
              title="Talep silinsin mi?"
              onConfirm={() => deleteLead(record.id)}
            >
              <Button size="small" icon={<DeleteOutlined />} danger />
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Teklif Talepleri (CRM)
        </h1>
        <p className="text-slate-500 text-sm">
          Web sitesinden gelen müşteri taleplerini ve satış aşamalarını yönetin
        </p>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={leads}
        className="bg-white rounded-xl border border-slate-200 overflow-hidden"
      />

      <Drawer
        title={activeLead ? `${activeLead.fullName} — Talep Detayı` : ""}
        open={!!activeLead}
        onClose={() => setActiveLead(null)}
        size={480}
      >
        {activeLead && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <p>
                <strong>Firma:</strong> {activeLead.companyName || "-"}
              </p>
              <p>
                <strong>E-Posta:</strong> {activeLead.email}
              </p>
              <p>
                <strong>Telefon:</strong> {activeLead.phone}
              </p>
              <p>
                <strong>Hizmet:</strong> {activeLead.serviceType}
              </p>
              <p>
                <strong>Bütçe:</strong>{" "}
                {activeLead.budgetRange || "Belirtilmedi"}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                Müşteri Mesajı
              </h4>
              <p className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-slate-800 text-sm whitespace-pre-wrap">
                {activeLead.message}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                Yönetici Görüşme Notları
              </h4>
              <Input.TextArea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Telefon görüşmesi notları, verilen fiyat teklifi vb..."
              />
              <Button
                type="primary"
                className="mt-3"
                loading={saving}
                onClick={() => updateLead(activeLead.id, { notes })}
              >
                Notu Kaydet
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
