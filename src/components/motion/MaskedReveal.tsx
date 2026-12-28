"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_APERTURE, VIEWPORT_ONCE } from "@/lib/motion";

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.85,
  y = 28,
  className,
}: MaskedRevealProps) {
  return (
    <div style={{ overflow: "hidden" }} className={className}>
      <motion.div
        initial={{ y, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration, delay, ease: EASE_APERTURE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
