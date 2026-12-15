"use client";

import React from "react";
import { motion } from "framer-motion";
import { AppWindow, ArrowRight, Bot, Globe, MessagesSquare } from "lucide-react";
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
    icon: Globe,
    title: "Web siteleri",
    description:
      "Kiralama, mühendislik, danışmanlık ve benzeri işletmeler için tanıtım ve rezervasyon odaklı web sitelerini işinize göre uyarlayıp teslim ederiz.",
  },
  {
    icon: AppWindow,
    title: "Yazılım programları",
    description:
      "İşinizdeki tekrar eden işleri kolaylaştıran masaüstü ve web tabanlı programları geliştirir, kullanıma hazır şekilde size satarız.",
  },
  {
    icon: Bot,
    title: "Discord ve otomasyon botları",
    description:
      "Topluluk yönetimi, bildirim ve moderasyon için özel Discord botları ile rutin işleri sizin yerinize yapan otomasyonlar.",
  },
];

const steps = ["Bize yazın", "İhtiyacı konuşalım", "Uyarlayıp geliştirelim", "Teslim ve destek"];

/** Yavaşça dönen yörünge süsü */
function Orbit() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-60">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-10 rounded-full border border-white/5" />
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-betelgeuse shadow-[0_0_14px_3px_rgba(255,154,98,0.6)]" />
      </motion.div>
      <motion.div
        className="absolute inset-10"
        animate={{ rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-rigel" />
      </motion.div>
    </div>
  );
}

export function SalesSection() {
  return (
    <section id="satis" className="relative py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rigel">
              02 · Satış
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Geliştirdiğimiz yazılımlar, <span className="text-gradient-orion">size hazır.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-slate-400">
              Orion Development web siteleri ve yazılım programları geliştirir
              ve satar. İhtiyacınızı anlatın; size uygun çözümü birlikte
              belirleyelim, işinize göre uyarlayıp teslim edelim.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141a33] to-space-2 p-7">
              <Orbit />
              <div className="relative flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-betelgeuse/15 text-betelgeuse">
                  <MessagesSquare className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Yazılımı yapanla doğrudan konuşun
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-300">
                    Aracı yok. Sorunuzu, talebinizi ya da değişiklik isteğinizi
                    doğrudan yazılımı geliştirene iletirsiniz; süreç hızlı ve
                    şeffaf ilerler.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <ol className="relative mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[5px] hidden h-px bg-gradient-to-r from-betelgeuse/60 via-white/15 to-rigel/60 sm:block" />
            {steps.map((label, i) => (
              <Reveal key={label} delay={0.15 + i * 0.08}>
                <li className="relative">
                  <span className="block h-[11px] w-[11px] rounded-full border border-white/30 bg-space" />
                  <p className="mt-3 font-mono text-[11px] text-slate-500">0{i + 1}</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-slate-200">{label}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          {offers.map((offer, i) => {
            const Icon = offer.icon;
            return (
              <Reveal key={offer.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group flex items-start gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-rigel/40 group-hover:text-rigel">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{offer.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{offer.description}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <a
              href="#teklif"
              className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-rigel transition-colors hover:text-white"
            >
              Neye ihtiyacınız olduğunu anlatın
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
