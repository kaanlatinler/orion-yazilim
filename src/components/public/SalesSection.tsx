"use client";

import React from "react";
import {
  GlobalOutlined,
  AppstoreOutlined,
  RobotOutlined,
  ApiOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Reveal } from "@/components/motion/Reveal";

/*
 * SATIŞ BÖLÜMÜ
 * Orion Development'ın ticaret tarafı: geliştirdiği web sitelerini ve
 * yazılım programlarını satması. Satış yurt içinde ve site üzerinden
 * iletişimle yürür; online mağaza yoktur. Yeni bir ürün türü eklemek için
 * `offers` dizisine bir öğe eklemek yeterli.
 */

const offers = [
  {
    icon: <GlobalOutlined className="text-xl" />,
    title: "Web Siteleri",
    description:
      "Kiralama, mühendislik, danışmanlık ve benzeri işletmeler için tanıtım ve rezervasyon odaklı web sitelerini işinize göre uyarlayıp teslim ederiz.",
  },
  {
    icon: <AppstoreOutlined className="text-xl" />,
    title: "Yazılım Programları",
    description:
      "İşinizdeki tekrar eden işleri kolaylaştıran masaüstü ve web tabanlı programları geliştirir, kullanıma hazır şekilde size satarız.",
  },
  {
    icon: <RobotOutlined className="text-xl" />,
    title: "Discord & Otomasyon Botları",
    description:
      "Topluluk yönetimi, bildirim ve moderasyon için özel Discord botları ile rutin işleri sizin yerinize yapan otomasyonlar.",
  },
];

const steps = [
  { label: "Bize yazın" },
  { label: "İhtiyacı konuşalım" },
  { label: "Uyarlayıp geliştirelim" },
  { label: "Teslim ve destek" },
];

export function SalesSection() {
  return (
    <section
      id="satis"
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
                Satış
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Geliştirdiğimiz yazılımları size hazır olarak sunuyoruz
              </h2>
              <p className="mt-4 text-slate-600 text-base leading-relaxed">
                Orion Development web siteleri ve yazılım programları geliştirir
                ve satar. İhtiyacınızı bize anlatın; size uygun çözümü birlikte
                belirleyelim, işinize göre uyarlayıp teslim edelim.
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
                    <h3 className="font-bold text-lg">Yazılımı yapanla doğrudan konuşun</h3>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      Aracı yok. Sorunuzu, talebinizi ya da değişiklik
                      isteğinizi doğrudan yazılımı geliştirene iletirsiniz;
                      süreç hızlı ve şeffaf ilerler.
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
            {offers.map((offer, idx) => (
              <Reveal key={offer.title} delay={idx * 0.1}>
                <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/60 hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center transition-colors group-hover:bg-blue-700 group-hover:text-white">
                      {offer.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">
                        {offer.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {offer.description}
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
                Neye ihtiyacınız olduğunu anlatın
                <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
