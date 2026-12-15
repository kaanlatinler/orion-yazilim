"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button, Tag } from "antd";
import {
  ArrowRightOutlined,
  PlayCircleOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";

export function HeroSection() {
  return (
    <section className="relative bg-white pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden border-b border-slate-100">
      {/* Minimalist Mimari Grid Arka Plan */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute top-0 right-0 -z-10 w-[520px] h-[520px] bg-blue-50/80 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Sol Kolon: Editoryal Başlık & CTA */}
        <div className="lg:col-span-7">
          {/* <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Tag
              color="blue"
              className="px-3 py-1 text-xs font-semibold tracking-wide uppercase mb-6 rounded-full"
            >
              Kurumsal Web • Özel SaaS • İş Süreci Otomasyonu
            </Tag>
          </motion.div> */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold text-slate-950 tracking-tight leading-[1.08]"
          >
            İşletmeniz için{" "}
            <span className="text-blue-700 underline decoration-blue-200 decoration-4 underline-offset-8">
              ölçeklenebilir
            </span>{" "}
            dijital sistemler inşa ediyoruz.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl"
          >
            Hazır kalıplar yerine iş modelinize özel yüksek hızlı web
            platformları, çok kiracılı SaaS ürünleri ve operasyonel yükünüzü
            sıfırlayan yönetim panelleri geliştiriyoruz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#teklif">
              <Button
                type="primary"
                size="large"
                icon={<ArrowRightOutlined />}
                iconPlacement="end"
              >
                Projenizi Planlayalım
              </Button>
            </a>
            <a href="#demolar">
              <Button
                size="large"
                icon={<PlayCircleOutlined />}
                className="border-slate-300 text-slate-800"
              >
                Canlı Demoları İncele
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 pt-8 border-t border-slate-200/70 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600"
          >
            <span className="flex items-center gap-2">
              <CheckCircleFilled className="text-emerald-600" /> 3–5 İş Gününde
              Hızlı Kurulum
            </span>
            <span className="flex items-center gap-2">
              <CheckCircleFilled className="text-emerald-600" /> Özel Yönetim
              Paneli & Veritabanı
            </span>
            <span className="flex items-center gap-2">
              <CheckCircleFilled className="text-emerald-600" /> %99+ Lighthouse
              Performans Skoru
            </span>
          </motion.div>
        </div>

        {/* Sağ Kolon: İnteraktif Mimari Kartı */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative">
            <div className="flex items-center justify-between pb-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs font-mono text-slate-400">
                orion-core // production
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">
                    Mimari Altyapı
                  </p>
                  <p className="text-base font-semibold mt-0.5">
                    Next.js App Router + TypeScript
                  </p>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono rounded bg-emerald-500/15 text-emerald-400">
                  ACTIVE
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">
                    Veri & ORM Katmanı
                  </p>
                  <p className="text-base font-semibold mt-0.5">
                    MySQL + Prisma Enterprise
                  </p>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono rounded bg-blue-500/15 text-blue-400">
                  99.98% SLA
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-blue-600/15 border border-blue-500/30">
                  <p className="text-2xl font-bold text-white">&lt; 0.8s</p>
                  <p className="text-xs text-blue-200 mt-1">
                    Ortalama Sayfa Açılışı
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-2xl font-bold text-white">7/24</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Kesintisiz Teknik Destek
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
