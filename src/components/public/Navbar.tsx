"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { OrionWordmark } from "@/components/orion/Logo";

const navLinks = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Satış", href: "#satis" },
  { label: "Süreç", href: "#surec" },
  { label: "İşler", href: "#isler" },
  { label: "İletişim", href: "#teklif" },
];

export function Navbar({
  companyName = "Orion Development",
  showWork = true,
}: {
  companyName?: string;
  showWork?: boolean;
}) {
  const links = showWork ? navLinks : navLinks.filter((l) => l.href !== "#isler");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled
            ? "border border-white/10 bg-space/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label={`${companyName} ana sayfa`} className="rounded-lg">
          <OrionWordmark name={companyName} />
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden items-center md:flex"
          onPointerLeave={() => setHovered(null)}
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onPointerEnter={() => setHovered(item.href)}
              className="relative px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {hovered === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#teklif"
          className="group hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-space transition-shadow hover:shadow-[0_0_30px_-4px_rgba(255,154,98,0.7)] md:inline-flex"
        >
          Proje başlat
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobil menü"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-space-2/95 p-3 backdrop-blur-xl md:hidden"
          >
            {links.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href="#teklif"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-space"
            >
              Proje başlat
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
