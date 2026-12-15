"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/** Kullanıcının "hareketi azalt" tercihini tüm Framer Motion animasyonlarına uygular */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
