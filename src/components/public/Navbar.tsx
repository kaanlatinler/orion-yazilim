"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button, Drawer } from "antd";
import { MenuOutlined, ArrowRightOutlined } from "@ant-design/icons";

const navLinks = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Ticaret", href: "#ticaret" },
  { label: "Canlı Demolar", href: "#demolar" },
  { label: "Çalışma Süreci", href: "#surec" },
  { label: "Teklif Al", href: "#teklif" },
];

export function Navbar({
  companyName = "Orion Yazılım",
}: {
  companyName?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Marka Logosu */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-slate-950 flex items-center justify-center text-white font-bold tracking-tighter text-lg group-hover:bg-blue-700 transition-colors">
            O<span className="text-blue-400">.</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-950 tracking-tight text-lg leading-none">
              {companyName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-0.5">
              Software Engineering
            </span>
          </div>
        </Link>

        {/* Masaüstü Menü */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Aksiyon Butonları */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/admin/login">
            <Button type="text" className="text-slate-600 font-medium">
              Yönetim
            </Button>
          </Link>
          <a href="#teklif">
            <Button
              type="primary"
              icon={<ArrowRightOutlined />}
              iconPlacement="end"
            >
              Proje Başlat
            </Button>
          </a>
        </div>

        {/* Mobil Menü Tetikleyici */}
        <div className="md:hidden">
          <Button
            type="text"
            icon={<MenuOutlined className="text-lg" />}
            onClick={() => setMobileOpen(true)}
          />
        </div>
      </div>

      <Drawer
        title={companyName}
        placement="right"
        onClose={() => setMobileOpen(false)}
        open={mobileOpen}
        size={280}
      >
        <div className="flex flex-col gap-5">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-slate-800 hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
          <hr className="border-slate-100" />
          <a href="#teklif" onClick={() => setMobileOpen(false)}>
            <Button type="primary" block size="large">
              Ücretsiz Teklif Al
            </Button>
          </a>
        </div>
      </Drawer>
    </header>
  );
}
