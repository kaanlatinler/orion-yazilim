import React from "react";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/public/Navbar";
import { HeroSection } from "@/components/public/HeroSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import { SalesSection } from "@/components/public/SalesSection";
import { ProcessSection } from "@/components/public/ProcessSection";
import { DemoShowcase, ProjectItem } from "@/components/public/DemoShowcase";
import { ContactSection } from "@/components/public/ContactSection";
import { Footer } from "@/components/public/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";

// Yönetim panelinden yapılan değişiklikler en geç 1 dakika içinde yansır
export const revalidate = 60;

const BRAND = "Orion Development";

async function loadContent() {
  try {
    const [settings, rawProjects] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: 1 } }),
      prisma.project.findMany({
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
    ]);
    return { settings, rawProjects };
  } catch (error) {
    // Veritabanına ulaşılamazsa site yine de açılsın
    console.error("Ana sayfa içeriği yüklenemedi:", error);
    return { settings: null, rawProjects: [] };
  }
}

export default async function HomePage() {
  const { settings, rawProjects } = await loadContent();

  // Eski varsayılan isim kayıtlıysa yeni markayı kullan
  const companyName =
    settings?.companyName && settings.companyName !== "Orion Yazılım"
      ? settings.companyName
      : BRAND;

  const projects: ProjectItem[] = rawProjects.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    category: p.category,
    clientType: p.clientType,
    summary: p.summary,
    description: p.description,
    demoUrl: p.demoUrl,
    coverImage: p.coverImage,
    techStack: Array.isArray(p.techStack) ? (p.techStack as string[]) : [],
  }));

  return (
    <MotionRoot>
      <div className="orion-public flex min-h-screen flex-col bg-space text-slate-200">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-space"
        >
          İçeriğe geç
        </a>
        <Navbar companyName={companyName} showWork={projects.length > 0} />
        <main id="icerik" className="flex-1">
          <HeroSection showWork={projects.length > 0} />
          <ServicesSection />
          <SalesSection />
          <ProcessSection />
          {projects.length > 0 && <DemoShowcase projects={projects} />}
          <ContactSection
            companyName={companyName}
            email={settings?.email}
            phone={settings?.phone}
            whatsapp={settings?.whatsapp}
            address={settings?.address}
          />
        </main>
        <Footer companyName={companyName} showWork={projects.length > 0} />
      </div>
    </MotionRoot>
  );
}
