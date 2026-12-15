import React from "react";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/public/Navbar";
import { HeroSection } from "@/components/public/HeroSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import { TradeSection } from "@/components/public/TradeSection";
import { DemoShowcase, ProjectItem } from "@/components/public/DemoShowcase";
import { ContactSection } from "@/components/public/ContactSection";

export default async function HomePage() {
  const [settings, rawProjects] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    }),
  ]);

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
    <div className="min-h-screen flex flex-col">
      <Navbar companyName={settings?.companyName || "Orion Yazılım"} />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <TradeSection />
        <DemoShowcase projects={projects} />
        <ContactSection
          email={settings?.email}
          phone={settings?.phone}
          whatsapp={settings?.whatsapp}
          address={settings?.address}
        />
      </main>
      <footer className="bg-slate-950 border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {settings?.companyName || "Orion Yazılım"}.
        Tüm hakları saklıdır.
      </footer>
    </div>
  );
}
