"use client";

import React, { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  z: number; // derinlik (0.2 – 1): parallaks ve parlaklık
  r: number;
  phase: number;
  speed: number;
  warm: boolean;
}

/**
 * Hafif, tuval tabanlı yıldız alanı.
 * - İmleç hareketine göre derinlikli parallaks
 * - Görünmediğinde ve sekme gizliyken durur
 * - prefers-reduced-motion açıksa tek kare çizer
 */
export function Starfield({
  density = 0.00016,
  className = "",
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor(w * h * density), 420);
      dots = Array.from({ length: count }, () => {
        const z = 0.2 + Math.random() * 0.8;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: 0.3 + z * 1.1 * Math.random() + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.6,
          warm: Math.random() < 0.12,
        };
      });
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const tw = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(d.phase + (t / 1000) * d.speed);
        const px = d.x + pointer.x * d.z * 18;
        const py = d.y + pointer.y * d.z * 18 - (reduce ? 0 : ((t / 1000) * d.z * 2) % h);
        const y = ((py % h) + h) % h;
        ctx.globalAlpha = tw * (0.35 + d.z * 0.65);
        ctx.fillStyle = d.warm ? "#ffc9a8" : "#dbe6ff";
        ctx.beginPath();
        ctx.arc(px, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * -1;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * -1;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
