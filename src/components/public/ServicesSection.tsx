"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { Globe, Layers, Bot, ShieldCheck } from "lucide-react";
import { Constellation } from "@/components/orion/Constellation";
import { StarId } from "@/components/orion/stars";
import { Reveal } from "@/components/motion/Reveal";

const services: {
  star: StarId;
  starName: string;
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}[] = [
  {
    star: "betelgeuse",
    starName: "Betelgeuse",
    icon: Globe,
    title: "Kurumsal web platformları",
    description:
      "Markanızı doğru anlatan, hızlı açılan ve arama motorlarında bulunan web siteleri. İçeriği kendiniz yönetebileceğiniz bir panel ile birlikte.",
    features: ["Yönetim paneli", "WhatsApp & randevu akışı", "SEO odaklı yapı"],
  },
  {
    star: "rigel",
    starName: "Rigel",
    icon: Layers,
    title: "SaaS ürünleri",
    description:
      "Abonelikle satılan, çok müşterili bulut yazılımlarını fikir aşamasından ilk ödeme yapan kullanıcıya kadar birlikte inşa ediyoruz.",
    features: ["Çok kiracılı mimari", "Rol bazlı yetki", "Anlık raporlama"],
  },
  {
    star: "bellatrix",
    starName: "Bellatrix",
    icon: Bot,
    title: "Otomasyon ve entegrasyon",
    description:
      "Ekibinizin her gün elle yaptığı işleri devralan botlar ve servisler. Kullandığınız araçları birbirine konuşturuyoruz.",
    features: ["API entegrasyonları", "Telegram & WhatsApp botları", "Zamanlanmış raporlar"],
  },
  {
    star: "saiph",
    starName: "Saiph",
    icon: ShieldCheck,
    title: "Bakım ve sürekli gelişim",
    description:
      "Yayındaki sisteminizi güvende, güncel ve hızlı tutuyoruz. Yeni ihtiyaçlar çıktıkça ürününüz de büyümeye devam ediyor.",
    features: ["Otomatik yedekleme", "Güvenlik güncellemeleri", "Yeni modüller"],
  },
];

function ServiceCard({
  service,
  index,
  onActive,
}: {
  service: (typeof services)[number];
  index: number;
  onActive: (id: StarId | null) => void;
}) {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(255,154,98,0.13), transparent 70%)`;
  const Icon = service.icon;

  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        tabIndex={0}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left);
          my.set(e.clientY - r.top);
        }}
        onPointerEnter={() => onActive(service.star)}
        onPointerLeave={() => {
          onActive(null);
          mx.set(-200);
          my.set(-200);
        }}
        onFocus={() => onActive(service.star)}
        onBlur={() => onActive(null)}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
        <div className="relative flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-betelgeuse/40 group-hover:text-betelgeuse">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.15em] text-slate-500 transition-colors group-hover:text-slate-300">
            ✦ {service.starName}
          </span>
        </div>
        <h3 className="relative mt-6 font-display text-2xl font-bold tracking-tight text-white">
          {service.title}
        </h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-slate-400">
          {service.description}
        </p>
        <ul className="relative mt-6 flex flex-wrap gap-2">
          {service.features.map((f) => (
            <li
              key={f}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
            >
              {f}
            </li>
          ))}
        </ul>
      </motion.article>
    </Reveal>
  );
}

export function ServicesSection() {
  const [active, setActive] = useState<StarId | null>(null);

  return (
    <section id="hizmetler" className="relative py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-betelgeuse">
                01 · Ne yapıyoruz
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Dört yıldız, <br />
                tek takımyıldızı.
              </h2>
              <p className="mt-5 max-w-md text-slate-400">
                Her hizmetimiz Orion&apos;un bir yıldızından adını alıyor. Tek
                başlarına parlaklar; birlikte işinize yön gösteren bir harita
                oluşturuyorlar.
              </p>
            </Reveal>
            <div className="mt-8 hidden max-w-[300px] lg:block">
              <Constellation
                highlight={active}
                delay={0.2}
                className="h-auto w-full overflow-visible"
                title="Hizmetlerin Orion üzerindeki yerleri"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:col-span-7">
          {services.map((s, i) => (
            <ServiceCard key={s.star} service={s} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
