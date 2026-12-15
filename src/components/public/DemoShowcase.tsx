"use client";

import React, { useMemo, useState } from "react";
import { ConfigProvider, Drawer, Modal, Spin } from "antd";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Eye,
  Monitor,
  Play,
  Smartphone,
  Tablet,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { orionDarkTheme } from "@/lib/theme";

export interface ProjectItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  clientType: string;
  summary: string;
  description: string;
  demoUrl: string | null;
  coverImage: string;
  techStack: string[];
}

const categoryOptions = [
  { label: "Tümü", value: "ALL" },
  { label: "Kurumsal Web", value: "WEB_SYSTEM" },
  { label: "SaaS", value: "SAAS" },
  { label: "Otomasyon", value: "AUTOMATION" },
];

type Viewport = "DESKTOP" | "TABLET" | "MOBILE";
const viewports: { value: Viewport; label: string; icon: React.ElementType; width: string }[] = [
  { value: "DESKTOP", label: "Masaüstü", icon: Monitor, width: "100%" },
  { value: "TABLET", label: "Tablet", icon: Tablet, width: "768px" },
  { value: "MOBILE", label: "Mobil", icon: Smartphone, width: "390px" },
];

const hasLive = (p: ProjectItem) => Boolean(p.demoUrl && p.demoUrl !== "#");
const hasValidImage = (img: string) => Boolean(img) && img.startsWith("/uploads/");

/** Kapak görseli yoksa projeye özgü, deterministik bir mini yıldız haritası çizer */
function skyPoints(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  return Array.from({ length: 6 }, () => ({ x: 40 + rnd() * 320, y: 30 + rnd() * 160, r: 1.5 + rnd() * 2.5 }));
}

function SkyCover({ seed }: { seed: string }) {
  const pts = useMemo(() => skyPoints(seed), [seed]);
  return (
    <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <polyline
        points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="rgba(156,192,255,0.35)"
        strokeWidth="1"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i === 0 ? "#ff9a62" : "#dbe6ff"} />
      ))}
    </svg>
  );
}

function ProjectCard({
  project,
  onDetail,
  onPreview,
}: {
  project: ProjectItem;
  onDetail: () => void;
  onPreview: () => void;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  const live = hasLive(project);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25"
    >
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-space-2 via-[#101735] to-[#1b1230]">
        {hasValidImage(project.coverImage) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
            <SkyCover seed={project.slug} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-space via-space/30 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-space/60 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur">
          {project.clientType}
        </span>
        <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
          {project.title}
        </h3>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <p className="text-[15px] leading-relaxed text-slate-400">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <span key={t} className="font-mono text-[11px] text-slate-500">
              #{t.replace(/\s+/g, "")}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onDetail}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-white/40 hover:text-white"
          >
            <Eye className="h-4 w-4" aria-hidden="true" /> Detaylar
          </button>
          {live ? (
            <>
              <button
                type="button"
                onClick={onPreview}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-space transition-shadow hover:shadow-[0_0_30px_-6px_rgba(156,192,255,0.9)]"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Canlı önizle
              </button>
              <a
                href={project.demoUrl!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} demosunu yeni sekmede aç`}
                className="ml-auto rounded-full p-2 text-slate-400 transition-colors hover:text-white"
              >
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </>
          ) : (
            <a
              href="#teklif"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-rigel transition-colors hover:text-white"
            >
              Benzerini isteyin <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function DemoShowcase({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [preview, setPreview] = useState<ProjectItem | null>(null);
  const [viewport, setViewport] = useState<Viewport>("DESKTOP");
  const [iframeLoading, setIframeLoading] = useState(true);

  // Sadece içinde proje olan kategorileri göster
  const tabs = categoryOptions.filter(
    (c) => c.value === "ALL" || projects.some((p) => p.category === c.value),
  );
  const filtered = filter === "ALL" ? projects : projects.filter((p) => p.category === filter);

  const openPreview = (p: ProjectItem) => {
    setViewport("DESKTOP");
    setIframeLoading(true);
    setPreview(p);
  };

  return (
    <section id="isler" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-betelgeuse">
                03 · Seçili işler
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Anlatmak yerine <span className="text-gradient-orion">gösterelim.</span>
              </h2>
              <p className="mt-4 max-w-lg text-slate-400">
                Canlı demoları buradan, gerçek bir ziyaretçi gibi deneyebilirsiniz.
              </p>
            </div>

            {tabs.length > 2 && (
              <LayoutGroup id="work-tabs">
                <div
                  role="tablist"
                  aria-label="Proje kategorileri"
                  className="flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
                >
                  {tabs.map((c) => {
                    const on = filter === c.value;
                    return (
                      <button
                        key={c.value}
                        role="tab"
                        aria-selected={on}
                        onClick={() => setFilter(c.value)}
                        className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                          on ? "text-space" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId="work-tab-pill"
                            className="absolute inset-0 rounded-full bg-white"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative">{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            )}
          </div>
        </Reveal>

        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onDetail={() => setSelected(p)}
                onPreview={() => openPreview(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ConfigProvider theme={orionDarkTheme}>
        <Modal
          open={!!preview}
          onCancel={() => setPreview(null)}
          footer={null}
          width="94vw"
          centered
          destroyOnHidden
          styles={{ body: { padding: 0 } }}
          title={
            preview && (
              <div className="flex flex-wrap items-center justify-between gap-4 py-1 pr-8">
                <span className="font-display font-bold text-white">{preview.title}</span>
                <div className="flex items-center gap-2">
                  <div role="radiogroup" aria-label="Ekran boyutu" className="flex rounded-full border border-white/10 p-1">
                    {viewports.map((v) => {
                      const Icon = v.icon;
                      const on = viewport === v.value;
                      return (
                        <button
                          key={v.value}
                          role="radio"
                          aria-checked={on}
                          onClick={() => setViewport(v.value)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                            on ? "bg-white text-space" : "text-slate-300 hover:text-white"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">{v.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {preview.demoUrl && (
                    <a
                      href={preview.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-space"
                    >
                      Tam ekran <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )
          }
        >
          {preview?.demoUrl && (
            <div className="relative flex h-[78vh] items-center justify-center overflow-hidden bg-black/40">
              {iframeLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
                  <Spin size="large" />
                  <span className="text-xs text-slate-400">Demo yükleniyor…</span>
                </div>
              )}
              <div
                style={{ width: viewports.find((v) => v.value === viewport)!.width }}
                className="mx-auto h-full bg-white shadow-2xl transition-all duration-300"
              >
                <iframe
                  src={preview.demoUrl}
                  title={preview.title}
                  onLoad={() => setIframeLoading(false)}
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          )}
        </Modal>

        <Drawer
          title={selected?.title}
          placement="right"
          size={520}
          onClose={() => setSelected(null)}
          open={!!selected}
        >
          {selected && (
            <div className="space-y-8">
              <div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">
                  {selected.clientType}
                </span>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {selected.description}
                </p>
              </div>
              {selected.techStack.length > 0 && (
                <div>
                  <h4 className="mb-3 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500">
                    <Code2 className="h-4 w-4" aria-hidden="true" /> Kullanılan teknolojiler
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.techStack.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                {hasLive(selected) && (
                  <button
                    type="button"
                    onClick={() => {
                      const p = selected;
                      setSelected(null);
                      openPreview(p);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-space"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" /> Canlı önizle
                  </button>
                )}
                <a
                  href="#teklif"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 font-medium text-slate-200 hover:border-white/40"
                >
                  Benzer bir proje konuşalım
                </a>
              </div>
            </div>
          )}
        </Drawer>
      </ConfigProvider>
    </section>
  );
}
