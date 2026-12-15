"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Starfield } from "@/components/orion/Starfield";
import { Constellation } from "@/components/orion/Constellation";
import { BELT, StarId } from "@/components/orion/stars";

const headline: { text: string; accent?: boolean }[][] = [
  [{ text: "Dağınık" }, { text: "fikirleri," }],
  [{ text: "parlayan", accent: true }, { text: "ürünlere", accent: true }],
  [{ text: "bağlıyoruz." }],
];

export function HeroSection({ showWork = true }: { showWork?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [found, setFound] = useState<StarId[]>([]);
  const complete = found.length === BELT.length;

  // İmlece göre hafif 3B eğim
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 20 });

  // Kaydırırken katmanlar farklı hızlarda uzaklaşır
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const skyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const activate = (id: StarId) =>
    setFound((f) => (f.includes(id) ? f : [...f, id]));

  let wordIndex = 0;

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="nebula grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-space" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.25em" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-mono text-[11px] text-slate-400"
          >
            RA 05h 35m · Dec −05° · Orion
          </motion.p>

          <h1 className="mt-6 font-display text-[42px] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[76px]">
            {headline.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-1">
                {line.map((w) => {
                  const i = wordIndex++;
                  return (
                    <motion.span
                      key={w.text}
                      initial={reduce ? false : { y: "110%", rotate: 4 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`mr-[0.22em] inline-block ${w.accent ? "text-gradient-orion" : ""}`}
                    >
                      {w.text}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            Web platformları, SaaS ürünleri ve iş süreci otomasyonları
            tasarlıyor, geliştiriyor ve yayına alıyoruz. Her proje, doğru
            noktaları doğru sırayla birleştirmekle başlar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#teklif"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-space transition-shadow hover:shadow-[0_0_40px_-6px_rgba(255,154,98,0.8)]"
            >
              Projeni anlat
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={showWork ? "#isler" : "#hizmetler"}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium text-slate-200 transition-colors hover:border-white/40 hover:text-white"
            >
              {showWork ? "İşlerimize göz at" : "Neler yapıyoruz?"}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: skyY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative lg:col-span-5"
        >
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
            className="mx-auto w-full max-w-[420px]"
          >
            <Constellation
              found={found}
              onStarActivate={activate}
              className="h-auto w-full overflow-visible"
              title="Orion takımyıldızı. Kemerdeki üç yıldız tıklanabilir."
            />
          </motion.div>

          <div className="mt-2 flex justify-center" aria-live="polite">
            <AnimatePresence mode="wait">
              {!complete ? (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ delay: found.length ? 0 : 2.6 }}
                  className="flex items-center gap-3 font-mono text-[11px] text-slate-400"
                >
                  <span>Avcının kemerinde üç yıldız saklı. Bul ve dokun.</span>
                  <span className="flex gap-1" aria-label={`${found.length} / 3 bulundu`}>
                    {BELT.map((b) => (
                      <span
                        key={b}
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          found.includes(b) ? "bg-betelgeuse" : "bg-white/20"
                        }`}
                      />
                    ))}
                  </span>
                </motion.p>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="max-w-sm rounded-2xl border border-betelgeuse/30 bg-space-2/80 p-4 text-sm backdrop-blur"
                >
                  <p className="flex items-center gap-2 font-semibold text-white">
                    <Sparkles className="h-4 w-4 text-betelgeuse" /> Kemer tamam.
                  </p>
                  <p className="mt-1 text-slate-300">
                    Ayrıntıları fark eden birisiniz. Biz de öyleyiz.{" "}
                    <a href="#teklif" className="font-medium text-rigel underline-offset-4 hover:underline">
                      Tanışalım →
                    </a>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#hizmetler"
        aria-label="Aşağı kaydır"
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 md:flex"
      >
        Keşfet
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent to-white"
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
