"use client";

import React, { useState } from "react";
import { Form, Input, Select, Button, App } from "antd";
import {
  SendOutlined,
  WhatsAppOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { Reveal } from "@/components/motion/Reveal";

interface ContactProps {
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
}

export function ContactSection({
  email = "iletisim@orionyazilim.com",
  phone = "",
  whatsapp = "",
  address = "Antalya, Türkiye",
}: ContactProps) {
  // Yer tutucu (555 000 00 00) veya boş numara ziyaretçiye gösterilmez.
  const whatsappDigits = whatsapp.replace(/\D/g, "");
  const hasRealWhatsapp =
    whatsappDigits.length >= 10 && !whatsappDigits.endsWith("5550000000");
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

  const onFinish = async (values: Record<string, string>) => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Gönderim başarısız");

      message.success(
        "Talebiniz başarıyla alındı! En kısa sürede sizinle iletişime geçeceğiz.",
      );
      form.resetFields();
    } catch {
      message.error(
        "Bir hata oluştu. Lütfen tekrar deneyin veya e-posta ile ulaşın.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="teklif" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Proje Başlangıcı
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Fikrinizi veya ihtiyacınızı birlikte projelendirelim
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Formu doldurduğunuzda talebiniz doğrudan mühendislik ekibimizin
              paneline düşer. Aynı gün içinde teknik yol haritası ve
              fiyatlandırma ile dönüş yaparız.
            </p>

            <div className="mt-10 space-y-5 text-sm">
              <div className="flex items-center gap-3 text-slate-300">
                <MailOutlined className="text-blue-400 text-lg" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <EnvironmentOutlined className="text-blue-400 text-lg" />
                <span>{address}</span>
              </div>
              {hasRealWhatsapp && (
              <div className="pt-4">
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                    "Merhaba Orion Yazılım, yeni bir yazılım projesi hakkında bilgi almak istiyorum.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="large"
                    icon={<WhatsAppOutlined />}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white border-0 font-semibold"
                  >
                    WhatsApp ile Hızlı Görüş{phone ? ` (${phone})` : ""}
                  </Button>
                </a>
              </div>
              )}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl">
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                requiredMark="optional"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Form.Item
                    name="fullName"
                    label="Adınız Soyadınız"
                    rules={[{ required: true, message: "Ad soyad zorunludur" }]}
                  >
                    <Input placeholder="Örn: Ahmet Yılmaz" />
                  </Form.Item>

                  <Form.Item name="companyName" label="Firma / Kurum Adı">
                    <Input placeholder="Örn: Yılmaz Hukuk Bürosu" />
                  </Form.Item>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Form.Item
                    name="email"
                    label="E-Posta Adresiniz"
                    rules={[
                      { required: true, message: "E-posta zorunludur" },
                      { type: "email", message: "Geçerli bir e-posta girin" },
                    ]}
                  >
                    <Input placeholder="ornek@firma.com" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Telefon Numaranız"
                    rules={[{ required: true, message: "Telefon zorunludur" }]}
                  >
                    <Input placeholder="05XX XXX XX XX" />
                  </Form.Item>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Form.Item
                    name="serviceType"
                    label="İhtiyaç Duyulan Çözüm"
                    initialValue="Kurumsal Web"
                  >
                    <Select
                      options={[
                        {
                          label: "Kurumsal Web Sitesi & Yönetim Paneli",
                          value: "Kurumsal Web",
                        },
                        {
                          label: "Özel SaaS / Bulut Yazılım",
                          value: "Özel SaaS",
                        },
                        {
                          label: "İş Süreci Otomasyonu & Bot",
                          value: "Otomasyon",
                        },
                        {
                          label: "Mevcut Sistem Bakım & Geliştirme",
                          value: "Bakım",
                        },
                      ]}
                    />
                  </Form.Item>

                  <Form.Item name="budgetRange" label="Tahmini Bütçe Aralığı">
                    <Select
                      placeholder="Seçiniz (Opsiyonel)"
                      options={[
                        { label: "15.000 ₺ – 30.000 ₺", value: "15k-30k" },
                        { label: "30.000 ₺ – 60.000 ₺", value: "30k-60k" },
                        { label: "60.000 ₺ ve üzeri", value: "60k+" },
                      ]}
                    />
                  </Form.Item>
                </div>

                <Form.Item
                  name="message"
                  label="Proje Detayları"
                  rules={[
                    {
                      required: true,
                      message: "Lütfen projenizden kısaca bahsedin",
                    },
                  ]}
                >
                  <Input.TextArea
                    rows={4}
                    placeholder="İhtiyaçlarınızı, hedef tarihinizi veya incelediğiniz bir demo varsa notunuzu yazın..."
                  />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={loading}
                  icon={<SendOutlined />}
                  block
                >
                  Teklif Talebini Gönder
                </Button>
              </Form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
