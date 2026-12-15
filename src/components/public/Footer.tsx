import React from "react";
import { OrionWordmark } from "@/components/orion/Logo";

export function Footer({ companyName, showWork = true }: { companyName: string; showWork?: boolean }) {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <OrionWordmark name={companyName} />
          <p className="mt-3 font-mono text-[11px] text-slate-500">
            Fikirden yörüngeye. · © {new Date().getFullYear()} {companyName}
          </p>
        </div>
        <nav aria-label="Alt menü" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
          <a href="#hizmetler" className="text-slate-400 transition-colors hover:text-white">Hizmetler</a>
          <a href="#satis" className="text-slate-400 transition-colors hover:text-white">Satış</a>
          <a href="#surec" className="text-slate-400 transition-colors hover:text-white">Süreç</a>
          {showWork && <a href="#isler" className="text-slate-400 transition-colors hover:text-white">İşler</a>}
          <a href="#teklif" className="text-slate-400 transition-colors hover:text-white">İletişim</a>
        </nav>
      </div>
    </footer>
  );
}
