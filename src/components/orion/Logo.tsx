import React from "react";

/** Orion Development logomarkı: halka içinde Orion'un kemeri */
export function OrionMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="om-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9a62" />
          <stop offset="100%" stopColor="#9cc0ff" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="17" fill="none" stroke="url(#om-ring)" strokeWidth="1.6" />
      <line x1="12.5" y1="24" x2="27.5" y2="16" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="12.5" cy="24" r="2.2" fill="#fff" />
      <circle cx="20" cy="20" r="2.6" fill="#fff" />
      <circle cx="27.5" cy="16" r="2.2" fill="#fff" />
    </svg>
  );
}

export function OrionWordmark({ name = "Orion Development" }: { name?: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <span className="flex items-center gap-2.5">
      <OrionMark />
      <span className="font-display text-[17px] leading-none tracking-tight text-white">
        <span className="font-extrabold">{first}</span>
        {rest.length > 0 && (
          <span className="font-light text-slate-300"> {rest.join(" ")}</span>
        )}
      </span>
    </span>
  );
}
