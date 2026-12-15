"use client";

import React from "react";
import {
  ShoppingOutlined,
  GlobalOutlined,
  ApartmentOutlined,
  ApiOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Reveal } from "@/components/motion/Reveal";

/*
 * TICARET BÖLÜMÜ — YER TUTUCU İÇERİK
 * ------------------------------------------------------------------
 * Aşağıdaki metinler, Orion Development'ın ticaret faaliyetleri henüz
 * netleşmediği için genel tutulmuş taslak metinlerdir. Ziyaretçiye
 * "yer tutucu" ibaresi gösterilmez; doğru olmayan bir iddia da yoktur.
 * Kesinleşen bilgilerle güncellemek için yalnızca bu dosyadaki
 * `tradeAreas`, `steps` ve başlık metinlerini düzenlemek yeterli.
 *
 * TODO(Kaan): Ürün grupları (ne satılıyor/tedarik ediliyor?)
 * TODO(Kaan): Hedef müşteri (B2B, bayi, son kullanıcı?)
 * TODO(Kaan): Coğrafya (yurt içi / ithalat / ihracat?)
 * TODO(Kaan): Online satış kanalı var mı (e-ticaret, pazar yeri)?
 */

const tradeAreas = [
  {
    icon: <ShoppingOutlined className="text-xl" />,
    // TODO(Kaan): Gerçek ürün grubuyla değiştirin.
    title: "Ürün Tedariki",
    description:
      "İşletmenizin ihtiyaç duyduğu ürünleri güvenilir kaynaklardan bulur, fiyat ve kaliteyi karşılaştırarak size en uygun teklifi sunarız.",
  },
  {
    icon: <ApartmentOutlined className="text-xl" />,
    // TODO(Kaan): B2B / toptan satış yapılıyor mu?
    title: "Kurumsal Satış",
    description:
      "Şirketlere özel fiyatlandırma, düzenli sipariş planlaması ve tek noktadan iletişimle satın alma sürecinizi sadeleştiririz.",
  },
  {
    icon: <GlobalOutlined className="text-xl" />,
    // TODO(Kaan): İthalat/ihracat yoksa bu kartı kaldırın veya değiştirin.
    title: "Tedarik Ağı",
    description:
      "Üretici ve distribütörlerle kurduğumuz ilişkiler sayesinde doğru ürünü doğru zamanda kapınıza ulaştırırız.",
  },
];

const steps = [
  { label: "İhtiyacı dinleriz" },
  { label: "Teklif hazırlarız" },
  { label: "Tedarik ederiz" },
  { label: "Teslim ve takip" },
];

export function TradeSection() {
  return (
    <section
      id="ticaret"
      className="relative py-24 bg-white border-t border-slate-100 overflow-hidden"
    >
      {/* Arka plan parıltısı */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-blue-100/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 items-start">
          <Reveal>
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Ticaret
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Sadece yazılım değil, işinizin ihtiyaç duyduğu ürünler de
              </h2>
              <p className="mt-4 text-slate-600 text-base leading-relaxed">
                Orion Development yazılım geliştirmenin yanında ticaret de
                yapar. Bir yandan dijital altyapınızı kurarken, diğer yandan
                işinizi yürütmek için gereken ürünlerin tedarikinde de yanınızda
                oluruz.
              </p>

              {/* Yazılım + Ticaret birleşimi */}
              <div className="mt-8 rounded-2xl bg-slate-950 text-white p-6 relative overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_60%)]"
                />
                <div className="relative flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-600/20 text-blue-300 flex items-center justify-center">
                    <ApiOutlined className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Tek muhatap, iki uzmanlık</h3>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      Yazılım ve ürün tedarikini aynı ekipten almak; iletişimi
                      kolaylaştırır, süreci hızlandırır ve sorumluluğu tek
                      noktada toplar.
                    </p>
                  </div>
                </div>
              </div>

              {/* Süreç adımları */}
              <ol className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {steps.map((step, idx) => (
                  <Reveal key={step.label} delay={0.1 + idx * 0.08}>
                    <li className="h-full rounded-xl border border-slate-200/80 bg-white/80 backdrop-blur px-3 py-3">
                      <span className="text-[11px] font-bold text-blue-700 tracking-wider">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-800 leading-snug">
                        {step.label}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            {tradeAreas.map((area, idx) => (
              <Reveal key={area.title} delay={idx * 0.1}>
                <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/60 hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center transition-colors group-hover:bg-blue-700 group-hover:text-white">
                      {area.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <a
                href="#teklif"
                className="group inline-flex items-center gap-2 mt-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors"
              >
                Ürün talebiniz için bize yazın
                <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
