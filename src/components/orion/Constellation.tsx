"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BELT, LINKS, STARS, StarId, starById } from "./stars";

interface ConstellationProps {
  /** Vurgulanacak yıldız (ör. hizmet kartı üzerine gelindiğinde) */
  highlight?: StarId | null;
  /** Bulunan kemer yıldızları (easter egg) */
  found?: StarId[];
  onStarActivate?: (id: StarId) => void;
  showLabels?: boolean;
  /** Çizgilerin çizilmeye başlama gecikmesi (sn) */
  delay?: number;
  className?: string;
  title?: string;
}

export function Constellation({
  highlight = null,
  found = [],
  onStarActivate,
  showLabels = true,
  delay = 0.4,
  className = "",
  title = "Orion takımyıldızı",
}: ConstellationProps) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<StarId | null>(null);
  const active = hovered ?? highlight;
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const shown = reduce || inView;

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <radialGradient id="star-glow">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="link-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9a62" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#9cc0ff" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Bağlantı çizgileri: yıldızlar sırayla birbirine "bağlanır" */}
      <g>
        {LINKS.map(([a, b], i) => {
          const s1 = starById(a);
          const s2 = starById(b);
          const lit =
            active !== null && (a === active || b === active);
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={s1.x}
              y1={s1.y}
              x2={s2.x}
              y2={s2.y}
              stroke="url(#link-grad)"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: shown ? 1 : 0,
                opacity: !shown ? 0 : lit ? 1 : active ? 0.25 : 0.55,
                strokeWidth: lit ? 1.8 : 1,
              }}
              transition={{
                pathLength: { duration: 0.9, delay: delay + i * 0.18, ease: "easeInOut" },
                opacity: { duration: 0.4, delay: reduce ? 0 : 0 },
                strokeWidth: { duration: 0.3 },
              }}
            />
          );
        })}
      </g>

      {/* Yıldızlar */}
      {STARS.map((s, i) => {
        const isActive = active === s.id;
        const isBelt = BELT.includes(s.id);
        const isFound = found.includes(s.id);
        const interactive = Boolean(onStarActivate) && isBelt;
        const labelLeft = s.x > 220;

        return (
          <g
            key={s.id}
            onPointerEnter={() => setHovered(s.id)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(s.id)}
            onBlur={() => setHovered(null)}
            onClick={interactive ? () => onStarActivate?.(s.id) : undefined}
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onStarActivate?.(s.id);
                    }
                  }
                : undefined
            }
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? `${s.name} yıldızı${isFound ? " (bulundu)" : ""}` : undefined}
            aria-pressed={interactive ? isFound : undefined}
            style={{ cursor: interactive ? "pointer" : "default" }}
          >
            {/* geniş, görünmez dokunma alanı */}
            <circle cx={s.x} cy={s.y} r={18} fill="transparent" />
            <motion.circle
              cx={s.x}
              cy={s.y}
              fill="url(#star-glow)"
              initial={reduce ? false : { r: 0, opacity: 0 }}
              animate={{
                r: shown ? s.r * (isActive || isFound ? 7 : 4.2) : 0,
                opacity: !shown ? 0 : isActive || isFound ? 0.95 : 0.55,
              }}
              transition={{ duration: 0.5, delay: reduce ? 0 : isActive ? 0 : 0.1 + i * 0.08 }}
            />
            <motion.circle
              cx={s.x}
              cy={s.y}
              fill={isFound ? "#ffd2b3" : s.color}
              initial={reduce ? false : { r: 0 }}
              animate={
                !shown
                  ? { r: 0 }
                  : reduce
                  ? { r: s.r }
                  : { r: isActive ? s.r * 1.35 : [s.r, s.r * 0.82, s.r] }
              }
              transition={
                isActive || reduce
                  ? { duration: 0.25 }
                  : { duration: 2.6 + (i % 3) * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.12 }
              }
            />
            {isFound && (
              <motion.circle
                cx={s.x}
                cy={s.y}
                fill="none"
                stroke="#ff9a62"
                strokeWidth={1}
                initial={{ r: s.r, opacity: 1 }}
                animate={{ r: s.r * 6, opacity: 0 }}
                transition={{ duration: 1.4, repeat: reduce ? 0 : Infinity, ease: "easeOut" }}
              />
            )}
            {showLabels && (
              <motion.g
                initial={false}
                animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : labelLeft ? 6 : -6 }}
                transition={{ duration: 0.25 }}
                pointerEvents="none"
              >
                <text
                  x={labelLeft ? s.x - 16 : s.x + 16}
                  y={s.y - 2}
                  textAnchor={labelLeft ? "end" : "start"}
                  className="fill-white font-mono"
                  fontSize="12"
                  fontWeight={600}
                >
                  {s.name}
                </text>
                <text
                  x={labelLeft ? s.x - 16 : s.x + 16}
                  y={s.y + 13}
                  textAnchor={labelLeft ? "end" : "start"}
                  className="fill-slate-400 font-mono"
                  fontSize="9.5"
                >
                  {s.note}
                </text>
              </motion.g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
