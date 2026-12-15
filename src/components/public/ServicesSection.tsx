"use client";

import React from "react";
import { Card, Tag } from "antd";
import {
  GlobalOutlined,
  CloudServerOutlined,
  RobotOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";
import { Reveal } from "@/components/motion/Reveal";

const services = [
  {
    icon: <GlobalOutlined className="text-2xl text-blue-700" />,
    tag: "Kurumsal Web",
    title: "Sektöre Özel Kurumsal Web Platformları",
    description:
      "Hukuk büroları, diş klinikleri, mühendislik firmaları ve gayrimenkul ofisleri için mevzuata uyumlu, yüksek dönüşümlü ve SEO odaklı kurumsal arayüzler.",
    features: [
      "Özel Yönetim Paneli",
      "WhatsApp & Randevu Akışı",
      "Yüksek Google Hız Skoru",
    ],
  },
  {
    icon: <CloudServerOutlined className="text-2xl text-blue-700" />,
    tag: "SaaS Ürünleri",
    title: "Çok Kiracılı (Multi-Tenant) Bulut Yazılımlar",
    description:
      "QR menü sistemleri, restoran POS çözümleri ve abonelik tabanlı B2B SaaS platformlarını sıfırdan ölçeklenebilir veritabanı mimarisiyle kodluyoruz.",
    features: [
      "Subdomain Yönlendirme",
      "Rol Bazlı Yetkilendirme",
      "Gerçek Zamanlı Raporlama",
    ],
  },
  {
    icon: <RobotOutlined className="text-2xl text-blue-700" />,
    tag: "Otomasyon & Entegrasyon",
    title: "İş Süreci Otomasyonu ve Özel Botlar",
    description:
      "Tekrarlayan operasyonel görevleri ortadan kaldıran API entegrasyonları, veri toplama servisleri, Telegram/WhatsApp bildirim ve raporlama botları.",
    features: [
      "7/24 Otonom Çalışma",
      "Üçüncü Parti API Bağlantısı",
      "Hata & Log İzleme",
    ],
  },
  {
    icon: <DatabaseOutlined className="text-2xl text-blue-700" />,
    tag: "Bakım & Altyapı",
    title: "Sunucu Yönetimi, Güvenlik ve Sürekli Geliştirme",
    description:
      "Mevcut projelerinizin performans optimizasyonu, veritabanı yedekleme otomasyonları, SSL güvenliği ve yeni modül geliştirmeleri.",
    features: [
      "Günlük Otomatik Yedek",
      "DDoS & Güvenlik Sertleştirme",
      "Öncelikli Destek Hattı",
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="hizmetler" className="py-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Uzmanlık Alanlarımız
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              İşinizi büyüten uçtan uca yazılım çözümleri
            </h2>
            <p className="mt-4 text-slate-600 text-base">
              Sadece arayüz tasarlamıyor; veritabanından sunucu güvenliğine
              kadar tüm yaşam döngüsünü mühendislik disipliniyle kurguluyoruz.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 0.08}>
              <Card
                hoverable
                className="h-full border-slate-200/80 hover:border-blue-300 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <Tag className="m-0 font-medium text-slate-600 bg-slate-100 border-0">
                    {service.tag}
                  </Tag>
                </div>

                <h3 className="text-xl font-bold text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                  {service.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 border border-slate-200/70"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
