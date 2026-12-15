"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  {
    star: "Alnitak",
    label: "Keşif",
    title: "Önce dinliyoruz",
    body: "İşinizi, müşterilerinizi ve hedefinizi konuşuyoruz. Neyin gerçekten gerekli olduğunu birlikte netleştirip net bir kapsam ve takvim çıkarıyoruz.",
  },
  {
    star: "Alnilam",
    label: "İnşa",
    title: "Sonra birlikte inşa ediyoruz",
    body: "Kısa aralıklarla çalışan sürümler paylaşıyoruz. Ne gördüğünüzü, ne hissettiğinizi duyup yönü her adımda birlikte düzeltiyoruz.",
  },
  {
    star: "Mintaka",
    label: "Yörünge",
    title: "Ve yörüngeye oturtuyoruz",
    body: "Yayına alıyor, ölçüyor ve iyileştiriyoruz. Ürününüz yayında kaldıkça yanında olmaya devam ediyoruz.",
  },
];

function StepNode({
  progress,
  at,
}: {
  progress: MotionValue<number>;
  at: number;
}) {
  const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
  const scale = useTransform(lit, [0, 1], [0.6, 1]);
  return (
    <span className="absolute left-0 top-1 flex h-6 w-6 -translate-x-1/2 items-center justify-center">
      <span className="absolute h-2 w-2 rounded-full bg-white/25" />
      <motion.span
        style={{ opacity: lit, scale }}
        className="absolute h-6 w-6 rounded-full bg-betelgeuse/25 blur-[2px]"
      />
      <motion.span
        style={{ opacity: lit, scale }}
        className="absolute h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,154,98,0.6)]"
      />
    </span>
  );
}

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="surec" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rigel">
            03 · Nasıl çalışıyoruz
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Avcının kemeri gibi: <span className="text-slate-500">üç adım, tek çizgi.</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16 ml-3 sm:ml-6">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-betelgeuse via-[#c7b8ff] to-rigel"
          />

          <ol className="space-y-20">
            {steps.map((s, i) => (
              <li key={s.star} className="relative pl-10 sm:pl-16">
                <StepNode progress={progress} at={(i + 0.4) / steps.length} />
                <Reveal>
                  <div className="grid gap-4 sm:grid-cols-12 sm:gap-10">
                    <div className="sm:col-span-4">
                      <p className="font-mono text-xs text-slate-500">
                        0{i + 1} — {s.star}
                      </p>
                      <p className="mt-2 font-display text-3xl font-bold text-white">
                        {s.label}
                      </p>
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="text-lg font-semibold text-slate-100">{s.title}</h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-slate-400">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
