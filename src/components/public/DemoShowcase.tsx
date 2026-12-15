"use client";

import React, { useState } from "react";
import { Segmented, Tag, Button, Drawer, Modal, Spin } from "antd";
import {
  ExportOutlined,
  EyeOutlined,
  CodeOutlined,
  DesktopOutlined,
  TabletOutlined,
  MobileOutlined,
  PlaySquareOutlined,
} from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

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
  { label: "SaaS Platformları", value: "SAAS" },
  { label: "Otomasyon", value: "AUTOMATION" },
];

export function DemoShowcase({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [livePreviewProject, setLivePreviewProject] =
    useState<ProjectItem | null>(null);
  const [viewport, setViewport] = useState<"DESKTOP" | "TABLET" | "MOBILE">(
    "DESKTOP",
  );
  const [iframeLoading, setIframeLoading] = useState(true);

  const filtered =
    filter === "ALL" ? projects : projects.filter((p) => p.category === filter);

  const hasValidImage = (img: string) => img && img.startsWith("/uploads/");

  const openLivePreview = (project: ProjectItem) => {
    setViewport("DESKTOP");
    setIframeLoading(true);
    setLivePreviewProject(project);
  };

  const getViewportWidth = () => {
    if (viewport === "MOBILE") return "390px";
    if (viewport === "TABLET") return "768px";
    return "100%";
  };

  return (
    <section id="demolar" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Canlı Demo & Referans Vitrini
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Geliştirdiğimiz sistemleri canlı test edin
              </h2>
            </div>

            <Segmented
              size="large"
              options={categoryOptions}
              value={filter}
              onChange={(val) => setFilter(val as string)}
            />
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const hasLiveUrl = Boolean(
                project.demoUrl && project.demoUrl !== "#",
              );

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col"
                >
                  {/* Tarayıcı Çerçevesi */}
                  <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-rose-400 transition-colors" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-amber-400 transition-colors" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-emerald-400 transition-colors" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 truncate max-w-[220px]">
                      {hasLiveUrl
                        ? project.demoUrl!.replace("https://", "")
                        : `${project.slug}.orionyazilim.com`}
                    </span>
                    <Tag color="blue" className="m-0 text-[11px]">
                      {project.clientType}
                    </Tag>
                  </div>

                  {/* Ekran Görüntüsü veya Mimari Kart */}
                  <div className="relative h-60 bg-slate-900 overflow-hidden">
                    {hasValidImage(project.coverImage) ? (
                      <>
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 text-[10px] font-mono rounded bg-black/50 text-white backdrop-blur-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <h3 className="text-xl font-bold text-white leading-snug">
                            {project.title}
                          </h3>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 flex flex-col justify-between">
                        <div className="flex flex-wrap gap-1.5 z-10">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[11px] font-mono rounded bg-white/10 text-white/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="z-10">
                          <p className="text-xs uppercase tracking-widest text-blue-300 font-semibold">
                            Orion Production Build
                          </p>
                          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                            {project.title}
                          </h3>
                        </div>
                        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full border border-white/10 group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    )}
                  </div>

                  {/* Alt İçerik & Aksiyonlar */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <Button
                        icon={<EyeOutlined />}
                        onClick={() => setSelectedProject(project)}
                      >
                        Teknik Detay
                      </Button>

                      {hasLiveUrl ? (
                        <div className="flex items-center gap-2">
                          <Button
                            type="primary"
                            icon={<PlaySquareOutlined />}
                            onClick={() => openLivePreview(project)}
                          >
                            Canlı Önizle
                          </Button>
                          <a
                            href={project.demoUrl!}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              icon={<ExportOutlined />}
                              title="Yeni Sekmede Aç"
                            />
                          </a>
                        </div>
                      ) : (
                        <a href="#teklif">
                          <Button type="primary" ghost>
                            Benzer Sistem Talep Et
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* İnteraktif Canlı Iframe Önizleme Modalı (Responsive Switcher) */}
      <Modal
        open={!!livePreviewProject}
        onCancel={() => setLivePreviewProject(null)}
        footer={null}
        width="94vw"
        centered
        styles={{ body: { padding: 0 } }}
        title={
          livePreviewProject && (
            <div className="flex flex-wrap items-center justify-between gap-4 pr-8 py-1">
              <div>
                <span className="font-bold text-slate-900">
                  {livePreviewProject.title}
                </span>
                <span className="ml-3 text-xs font-mono text-slate-400 hidden sm:inline">
                  {livePreviewProject.demoUrl}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Segmented
                  value={viewport}
                  onChange={(val) =>
                    setViewport(val as "DESKTOP" | "TABLET" | "MOBILE")
                  }
                  options={[
                    {
                      label: "Masaüstü",
                      value: "DESKTOP",
                      icon: <DesktopOutlined />,
                    },
                    {
                      label: "Tablet",
                      value: "TABLET",
                      icon: <TabletOutlined />,
                    },
                    {
                      label: "Mobil",
                      value: "MOBILE",
                      icon: <MobileOutlined />,
                    },
                  ]}
                />
                {livePreviewProject.demoUrl && (
                  <a
                    href={livePreviewProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      type="primary"
                      size="small"
                      icon={<ExportOutlined />}
                    >
                      Tam Ekran
                    </Button>
                  </a>
                )}
              </div>
            </div>
          )
        }
      >
        {livePreviewProject?.demoUrl && (
          <div className="bg-slate-200/80 h-[78vh] flex items-center justify-center overflow-hidden relative">
            {iframeLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100/80 z-10 gap-3">
                <Spin size="large" />
                <span className="text-xs font-medium text-slate-500">
                  Canlı demo yükleniyor...
                </span>
              </div>
            )}
            <div
              style={{ width: getViewportWidth() }}
              className="h-full bg-white shadow-2xl transition-all duration-300 mx-auto"
            >
              <iframe
                src={livePreviewProject.demoUrl}
                title={livePreviewProject.title}
                onLoad={() => setIframeLoading(false)}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </Modal>

      {/* Proje Detay Drawer */}
      <Drawer
        title={selectedProject?.title}
        placement="right"
        size={520}
        onClose={() => setSelectedProject(null)}
        open={!!selectedProject}
      >
        {selectedProject && (
          <div className="space-y-6">
            <div>
              <Tag color="blue">{selectedProject.clientType}</Tag>
              <p className="mt-4 text-slate-700 leading-relaxed text-base">
                {selectedProject.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <CodeOutlined /> Kullanılan Teknolojiler
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <Tag key={tech} className="px-3 py-1 text-sm">
                    {tech}
                  </Tag>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
              {selectedProject.demoUrl && selectedProject.demoUrl !== "#" && (
                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<PlaySquareOutlined />}
                  onClick={() => {
                    const target = selectedProject;
                    setSelectedProject(null);
                    openLivePreview(target);
                  }}
                >
                  Sayfa İçinde Canlı Test Et
                </Button>
              )}
              <a href="#teklif" onClick={() => setSelectedProject(null)}>
                <Button size="large" block>
                  İşletmeniz İçin Benzer Proje Teklifi Alın
                </Button>
              </a>
            </div>
          </div>
        )}
      </Drawer>
    </section>
  );
}
