"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandMarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
  spinOnHover?: boolean;
}

export function BrandMark({ tone = "light", size = "md" }: BrandMarkProps) {
  const color = tone === "dark" ? "#f2eee6" : "#111110";
  const accent = tone === "dark" ? "#c5a572" : "#c84323";
  const iconSize = size === "sm" ? 18 : 22;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size === "sm" ? "0.5rem" : "0.65rem",
        color,
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{
          transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          flexShrink: 0,
        }}
        className="kadra-aperture-icon"
      >
        <rect x="2" y="2" width="24" height="24" stroke={color} strokeWidth="1.4" />
        <line x1="2" y1="14" x2="11" y2="14" stroke={color} strokeWidth="1.4" />
        <line x1="17" y1="14" x2="26" y2="14" stroke={color} strokeWidth="1.4" />
        <line x1="14" y1="2" x2="14" y2="11" stroke={color} strokeWidth="1.4" />
        <line x1="14" y1="17" x2="14" y2="26" stroke={color} strokeWidth="1.4" />
        <rect x="11.5" y="11.5" width="5" height="5" fill={accent} />
      </svg>
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: size === "sm" ? "0.95rem" : "1.08rem",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          textTransform: "uppercase",
        }}
      >
        {BRAND_CONFIG.wordmark}
      </span>
    </span>
  );
}
