"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Card, App } from "antd";
import {
  LockOutlined,
  MailOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();
      if (!res.ok) {
        message.error(data.error || "Giriş başarısız.");
        return;
      }

      message.success(`Hoş geldin, ${data.user.name}`);
      router.push("/admin");
      router.refresh();
    } catch {
      message.error("Bağlantı hatası oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
            O.
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Orion Yönetim Merkezi
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Devam etmek için yönetici kimliğinizle giriş yapın
          </p>
        </div>

        <Card className="shadow-2xl border-slate-800">
          <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
            <Form.Item
              name="email"
              label="Yönetici E-Posta"
              rules={[
                { required: true, message: "E-posta adresinizi girin" },
                { type: "email", message: "Geçerli bir e-posta girin" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-slate-400" />}
                placeholder="admin@orionyazilim.com"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Şifre"
              rules={[{ required: true, message: "Şifrenizi girin" }]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-slate-400" />}
                placeholder="••••••••"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              block
              className="mt-2"
            >
              Panele Giriş Yap
            </Button>
          </Form>
        </Card>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-slate-400 hover:text-white text-xs inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeftOutlined /> Ana Vitrine Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
