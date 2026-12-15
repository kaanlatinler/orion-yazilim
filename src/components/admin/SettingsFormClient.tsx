"use client";

import React, { useState } from "react";
import { Card, Form, Input, Button, App } from "antd";
import { SaveOutlined } from "@ant-design/icons";

interface SettingsData {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}

export function SettingsFormClient({
  initialData,
}: {
  initialData: SettingsData | null;
}) {
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

  const onFinish = async (values: SettingsData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      message.success("Şirket ve iletişim ayarları güncellendi.");
    } catch {
      message.error("Ayarlar kaydedilirken hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Şirket & Vitrin Ayarları
        </h1>
        <p className="text-slate-500 text-sm">
          İletişim bilgileri ve WhatsApp yönlendirme numarasını güncelleyin
        </p>
      </div>

      <Card>
        <Form
          layout="vertical"
          initialValues={
            initialData || {
              companyName: "Orion Development",
              tagline: "İşletmeler İçin Ölçeklenebilir Dijital Sistemler",
              email: "iletisim@orionyazilim.com",
              phone: "+90 555 000 00 00",
              whatsapp: "905550000000",
              address: "Antalya, Türkiye",
            }
          }
          onFinish={onFinish}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Form.Item
              name="companyName"
              label="Şirket / Marka Adı"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="email"
              label="Kurumsal E-Posta"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </div>

          <Form.Item name="tagline" label="Ana Slogan">
            <Input />
          </Form.Item>

          <div className="grid sm:grid-cols-2 gap-4">
            <Form.Item name="phone" label="Görünen Telefon Numarası">
              <Input />
            </Form.Item>
            <Form.Item
              name="whatsapp"
              label="WhatsApp Numarası (Başında 90 ile, boşluksuz)"
            >
              <Input placeholder="905550000000" />
            </Form.Item>
          </div>

          <Form.Item name="address" label="Ofis Konumu">
            <Input />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            icon={<SaveOutlined />}
            size="large"
            loading={loading}
          >
            Değişiklikleri Kaydet
          </Button>
        </Form>
      </Card>
    </div>
  );
}
