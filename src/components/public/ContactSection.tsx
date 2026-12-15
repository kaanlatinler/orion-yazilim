"use client";

import React, { useState } from "react";
import { ConfigProvider, Form, Input, Select } from "antd";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Loader2, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { orionDarkTheme } from "@/lib/theme";

interface ContactProps {
  companyName?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
}

export function ContactSection({
  companyName = "Orion Development",
  email,
  phone,
  whatsapp,
  address,
}: ContactProps) {
  // Yer tutucu (555 000 00 00) veya boş numara ziyaretçiye gösterilmez.
  const whatsappDigits = (whatsapp ?? "").replace(/\D/g, "");
  const hasRealWhatsapp =
    whatsappDigits.length >= 10 && !whatsappDigits.endsWith("5550000000");
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFinish = async (values: Record<string, string>) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Gönderim başarısız");
      form.resetFields();
      setSent(true);
    } catch {
      setError(
        hasRealWhatsapp
          ? "Mesajınız gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp üzerinden yazın."
          : "Mesajınız gönderilemedi. Lütfen tekrar deneyin veya e-posta ile ulaşın.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="teklif" className="relative overflow-hidden py-28">
      <div aria-hidden="true" className="nebula fade-y pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rigel">
              05 · İletişim
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Bir sonraki yıldız <span className="text-gradient-orion">sizin projeniz</span> olsun.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-slate-400">
              Aklınızdaki fikri birkaç cümleyle anlatın. Aynı gün içinde size
              dönüp bir ön görüşme planlayalım.
            </p>

            <ul className="mt-10 space-y-4 text-sm">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="group flex items-center gap-3 text-slate-300 hover:text-white">
                    <Mail className="h-5 w-5 text-rigel" aria-hidden="true" />
                    <span className="underline-offset-4 group-hover:underline">{email}</span>
                  </a>
                </li>
              )}
              {address && (
                <li className="flex items-center gap-3 text-slate-300">
                  <MapPin className="h-5 w-5 text-rigel" aria-hidden="true" />
                  {address}
                </li>
              )}
            </ul>

            {hasRealWhatsapp && (
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  `Merhaba ${companyName}, bir proje hakkında konuşmak istiyorum.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp&apos;tan yazın{phone ? ` · ${phone}` : ""}
              </a>
            )}
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-space-2/70 p-6 backdrop-blur sm:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-betelgeuse/15 text-betelgeuse shadow-[0_0_60px_-10px_rgba(255,154,98,0.8)]"
                    >
                      <Sparkles className="h-7 w-7" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-6 font-display text-2xl font-bold text-white">Sinyaliniz bize ulaştı.</h3>
                    <p className="mt-2 max-w-sm text-slate-400">
                      Teşekkürler! En kısa sürede size dönüş yapacağız.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-8 text-sm font-medium text-rigel underline-offset-4 hover:underline"
                    >
                      Yeni bir mesaj gönder
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <ConfigProvider theme={orionDarkTheme}>
                      <Form form={form} layout="vertical" onFinish={onFinish} requiredMark="optional">
                        <div className="grid gap-x-4 sm:grid-cols-2">
                          <Form.Item name="fullName" label="Adınız soyadınız" rules={[{ required: true, message: "Adınızı yazın" }]}>
                            <Input autoComplete="name" placeholder="Ahmet Yılmaz" />
                          </Form.Item>
                          <Form.Item name="companyName" label="Firma adı">
                            <Input autoComplete="organization" placeholder="Yılmaz Hukuk Bürosu" />
                          </Form.Item>
                          <Form.Item
                            name="email"
                            label="E-posta"
                            rules={[
                              { required: true, message: "E-posta adresinizi yazın" },
                              { type: "email", message: "Geçerli bir e-posta girin" },
                            ]}
                          >
                            <Input type="email" autoComplete="email" placeholder="ornek@firma.com" />
                          </Form.Item>
                          <Form.Item name="phone" label="Telefon" rules={[{ required: true, message: "Telefon numaranızı yazın" }]}>
                            <Input type="tel" autoComplete="tel" placeholder="05XX XXX XX XX" />
                          </Form.Item>
                          <Form.Item name="serviceType" label="Ne arıyorsunuz?" initialValue="Kurumsal Web">
                            <Select
                              options={[
                                { label: "Kurumsal web sitesi", value: "Kurumsal Web" },
                                { label: "SaaS ürünü", value: "Özel SaaS" },
                                { label: "Otomasyon / bot", value: "Otomasyon" },
                                { label: "Mevcut sistemin bakımı", value: "Bakım" },
                              ]}
                            />
                          </Form.Item>
                          <Form.Item name="budgetRange" label="Tahmini bütçe">
                            <Select
                              allowClear
                              placeholder="Seçiniz"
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
                          label="Projenizden bahsedin"
                          rules={[{ required: true, message: "Kısaca projenizi anlatın" }]}
                        >
                          <Input.TextArea rows={4} placeholder="Ne yapmak istiyorsunuz, ne zaman yayında olmalı?" />
                        </Form.Item>

                        {error && (
                          <p role="alert" className="mb-4 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={loading}
                          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-space transition-shadow hover:shadow-[0_0_40px_-6px_rgba(255,154,98,0.8)] disabled:opacity-70"
                        >
                          {loading ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : null}
                          {loading ? "Gönderiliyor…" : "Gönder"}
                          {!loading && (
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          )}
                        </button>
                      </Form>
                    </ConfigProvider>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
