"use client";

import React from "react";
import type { TemplateItem } from "@/data/templates";

interface TemplateArtworkProps {
  template: TemplateItem;
  aspect?: "landscape" | "portrait" | "wide";
  priority?: boolean;
}

/**
 * Renders either a bespoke generated museum photograph OR a distinct,
 * art-directed architectural SVG/CSS poster composition for preview-only entries.
 */
export function TemplateArtwork({ template, aspect = "landscape" }: TemplateArtworkProps) {
  if (template.image) {
    return (
      <img
        src={template.image}
        alt={`${template.name} — ${template.subtitle}`}
        loading="eager"
        decoding="async"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: aspect === "portrait" ? "center 20%" : "center center",
          display: "block",
        }}
      />
    );
  }

  const [bg, fg, accent] = template.palette;

  switch (template.artworkVariant) {
    case "swiss-saas":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            position: "relative",
            padding: "3.4rem 7% 6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", opacity: 0.65 }}>
            <span>CADENCE / OS 2.4</span>
            <span>99.98% UPTIME</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "1rem", alignItems: "end" }}>
            <div>
              <div style={{ width: "36%", height: 2, backgroundColor: accent, marginBottom: "0.9rem" }} />
              <div style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.5rem)", fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 0.96 }}>
                Rhythm
                <br />
                without noise.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
              {[72, 92, 54, 86].map((w, i) => (
                <div key={i} style={{ height: 10, backgroundColor: "rgba(20,24,26,0.08)", position: "relative" }}>
                  <div style={{ height: "100%", width: `${w}%`, backgroundColor: i === 1 ? accent : fg, opacity: i === 1 ? 0.9 : 0.78 }} />
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(20,24,26,0.14)", paddingTop: "0.6rem", fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.55 }}>
            <span>RELEASE · 2026.12</span>
            <span>SWISS SYSTEM</span>
          </div>
        </div>
      );

    case "mono-index":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            padding: "3.4rem 7% 6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.6 }}>
            <span>ARCHIVE INDEX</span>
            <span>42 WORKS</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid rgba(17,17,16,0.22)" }}>
            {[
              ["01", "Kunsthalle Basel", "2026"],
              ["02", "Monocle Print", "2025"],
              ["03", "Nordic Lighting", "2025"],
              ["04", "Ceramic Study", "2024"],
            ].map(([idx, title, year]) => (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2.2rem 1fr auto",
                  alignItems: "baseline",
                  paddingBlock: "0.42rem",
                  borderBottom: "1px solid rgba(17,17,16,0.14)",
                  fontSize: "0.82rem",
                  letterSpacing: "-0.02em",
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.5 }}>{idx}</span>
                <span style={{ fontWeight: 500 }}>{title}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.5 }}>{year}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.35rem", lineHeight: 1 }}>
            Lumen Index
          </div>
        </div>
      );

    case "ceramic-objects":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <svg viewBox="0 0 400 260" style={{ width: "100%", height: "100%" }} aria-hidden="true">
            <rect width="400" height="260" fill={bg} />
            <rect x="65" y="185" width="270" height="18" fill="#ddd5c9" />
            <rect x="65" y="185" width="270" height="2" fill="rgba(32,30,27,0.15)" />
            <ellipse cx="170" cy="185" rx="44" ry="8" fill="rgba(32,30,27,0.08)" />
            <path d="M138 184 C132 145 144 96 154 78 L186 78 C196 96 208 145 202 184 Z" fill="#fcfaf7" stroke="#d5cec2" strokeWidth="1" />
            <path d="M154 78 Q170 84 186 78" fill="none" stroke="#cdc4b5" strokeWidth="1" />
            <path d="M230 184 L224 140 C224 134 274 134 274 140 L268 184 Z" fill={fg} />
            <ellipse cx="249" cy="138" rx="25" ry="4" fill="#3a3630" />
            <circle cx="98" cy="60" r="95" fill="rgba(255,252,246,0.38)" />
            <text x="28" y="218" fill={fg} opacity="0.58" fontSize="9" fontFamily="monospace" letterSpacing="2">KANSO · EDITION 04</text>
            <text x="28" y="242" fill={fg} opacity="0.88" fontSize="22" fontFamily="Georgia, serif" fontStyle="italic">Stoneware &amp; Form</text>
          </svg>
        </div>
      );

    case "optics-tech":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            position: "relative",
          }}
        >
          <svg viewBox="0 0 400 260" style={{ width: "100%", height: "100%" }} aria-hidden="true">
            <rect width="400" height="260" fill={bg} />
            {[74, 118, 162, 206].map((y) => (
              <line key={y} x1="28" y1={y} x2="372" y2={y} stroke="rgba(236,234,228,0.09)" strokeWidth="1" />
            ))}
            <circle cx="200" cy="130" r="68" fill="none" stroke="rgba(236,234,228,0.24)" strokeWidth="1" />
            <circle cx="200" cy="130" r="46" fill="none" stroke="rgba(236,234,228,0.45)" strokeWidth="1.2" />
            <circle cx="200" cy="130" r="21" fill="none" stroke={accent} strokeWidth="1.6" />
            <line x1="200" y1="54" x2="200" y2="212" stroke="rgba(236,234,228,0.18)" strokeDasharray="3 4" />
            <line x1="85" y1="130" x2="315" y2="130" stroke="rgba(236,234,228,0.18)" strokeDasharray="3 4" />
            <circle cx="200" cy="130" r="3" fill={accent} />
            <text x="28" y="236" fill={fg} opacity="0.65" fontSize="9" fontFamily="monospace" letterSpacing="1.6">VECTRA F 1.2 OPTICS · 0.002 MM</text>
          </svg>
        </div>
      );

    case "cassette-sound":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            padding: "3.4rem 7% 6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.4rem", marginTop: "0.25rem" }}>
            <div style={{ width: 62, height: 62, borderRadius: "50%", border: `1.5px solid rgba(237,233,224,0.35)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${accent}` }} />
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 44 }}>
              {[22, 36, 16, 44, 28, 40, 20, 32, 14, 26].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, backgroundColor: i % 3 === 0 ? accent : fg, opacity: 0.78 }} />
              ))}
            </div>
            <div style={{ width: 62, height: 62, borderRadius: "50%", border: `1.5px solid rgba(237,233,224,0.35)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${fg}` }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid rgba(237,233,224,0.14)", paddingTop: "0.6rem" }}>
            <span style={{ fontSize: "1.3rem", fontWeight: 500, letterSpacing: "-0.03em" }}>Cassette 09</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: accent, letterSpacing: "0.1em" }}>SIDE A · 42:18</span>
          </div>
        </div>
      );

    case "brutalist-agency":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            padding: "3.4rem 7% 6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: "clamp(2.1rem, 4vw, 3.4rem)", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: 0.86, textTransform: "uppercase" }}>
            Form
            <br />
            First<span style={{ color: accent }}>.</span>
          </div>
          <div style={{ borderTop: `2px solid ${fg}`, paddingTop: "0.55rem", display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em" }}>
            <span>GRIDWERK®</span>
            <span>ZÜRICH / BERLIN</span>
          </div>
        </div>
      );

    case "neural-prism":
      return (
        <div style={{ width: "100%", height: "100%", backgroundColor: bg, position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 400 260" style={{ width: "100%", height: "100%" }} aria-hidden="true">
            <rect width="400" height="260" fill={bg} />
            <defs>
              <linearGradient id="amberBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0" />
                <stop offset="50%" stopColor={accent} stopOpacity="0.65" />
                <stop offset="100%" stopColor={fg} stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <polygon points="150,58 250,58 292,202 108,202" fill="rgba(237,234,227,0.03)" stroke="rgba(237,234,227,0.24)" strokeWidth="1" />
            <rect x="0" y="124" width="400" height="16" fill="url(#amberBeam)" />
            <line x1="168" y1="58" x2="128" y2="202" stroke="rgba(237,234,227,0.12)" />
            <line x1="200" y1="58" x2="200" y2="202" stroke="rgba(212,137,63,0.45)" />
            <line x1="232" y1="58" x2="272" y2="202" stroke="rgba(237,234,227,0.12)" />
            <text x="26" y="236" fill={accent} fontSize="10" fontFamily="monospace" letterSpacing="2">HELIOS / OPTICAL CORE · 0.4 MS</text>
          </svg>
        </div>
      );

    case "kinetic-drift":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: bg,
            color: fg,
            padding: "3.4rem 7% 6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", fontWeight: 500, letterSpacing: "-0.06em", lineHeight: 0.85, opacity: 0.16, transform: "translateX(12px)" }}>
              DRIFT
            </div>
            <div style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", fontWeight: 500, letterSpacing: "-0.06em", lineHeight: 0.85, marginTop: "-0.55em", position: "relative" }}>
              DRIFT<span style={{ color: accent }}>.</span>
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.45rem", opacity: 0.78, marginTop: "0.25rem" }}>
              Liquid Typography
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: accent, letterSpacing: "0.1em" }}>
            <span>SUBZERO // 404</span>
            <span>GLSL LAB</span>
          </div>
        </div>
      );

    case "glass-strata":
      return (
        <div style={{ width: "100%", height: "100%", backgroundColor: bg, position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 400 260" style={{ width: "100%", height: "100%" }} aria-hidden="true">
            <rect width="400" height="260" fill={bg} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={72 + i * 24}
                y={56 + i * 15}
                width={200}
                height={108}
                fill={i % 2 === 0 ? "rgba(255,255,255,0.52)" : "rgba(100,114,122,0.18)"}
                stroke="rgba(23,24,25,0.22)"
                strokeWidth="0.9"
              />
            ))}
            <text x="28" y="218" fill={fg} opacity="0.58" fontSize="9" fontFamily="monospace" letterSpacing="2">STRATA / CLOUD ARCHITECTURE</text>
            <text x="28" y="242" fill={fg} opacity="0.88" fontSize="20" fontFamily="Georgia, serif" fontStyle="italic">Layered Clarity</text>
          </svg>
        </div>
      );

    case "east-pavilion":
      return (
        <div style={{ width: "100%", height: "100%", backgroundColor: bg, color: fg, padding: "3.4rem 7% 6%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.65rem", height: "60%" }}>
            <div style={{ backgroundColor: "#dcd5c8", borderBottom: `2px solid ${fg}` }} />
            <div style={{ backgroundColor: "#24221f", borderBottom: `2px solid ${fg}`, transform: "translateY(-8%)" }} />
            <div style={{ backgroundColor: "#cdc4b5", borderBottom: `2px solid ${fg}` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", lineHeight: 1 }}>
              Winter Exhibition <span style={{ fontStyle: "italic" }}>’26</span>
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.6 }}>HALL 01—08</span>
          </div>
        </div>
      );

    case "object-store":
      return (
        <div style={{ width: "100%", height: "100%", backgroundColor: bg, color: fg, padding: "3.4rem 7% 6%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ width: 84, height: 84, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ffffff, #bdb6a8 68%, #777166)" }} />
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "clamp(1.6rem, 3vw, 2.35rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 0.92 }}>
                Monolith
                <br />
                Lamp
              </div>
              <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginTop: 10 }}>
                <span style={{ width: 11, height: 11, backgroundColor: "#111110", borderRadius: "50%" }} />
                <span style={{ width: 11, height: 11, backgroundColor: "#c5a572", borderRadius: "50%" }} />
                <span style={{ width: 11, height: 11, backgroundColor: "#d6d1c6", borderRadius: "50%", border: "1px solid #999" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0.6 }}>
            <span>OBJECT 04 · € 420</span>
            <span>LIMITED 250</span>
          </div>
        </div>
      );

    case "hyperion-zero":
    default:
      return (
        <div style={{ width: "100%", height: "100%", backgroundColor: bg, position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 400 260" style={{ width: "100%", height: "100%" }} aria-hidden="true">
            <rect width="400" height="260" fill={bg} />
            <defs>
              <radialGradient id="chromeOrb" cx="42%" cy="34%" r="60%">
                <stop offset="0%" stopColor="#f8f5ee" />
                <stop offset="35%" stopColor="#b0a99d" />
                <stop offset="72%" stopColor="#2c2925" />
                <stop offset="100%" stopColor="#090908" />
              </radialGradient>
            </defs>
            <line x1="0" y1="168" x2="400" y2="168" stroke="rgba(197,165,114,0.35)" strokeWidth="0.8" />
            <ellipse cx="200" cy="112" rx="50" ry="50" fill="url(#chromeOrb)" />
            <ellipse cx="200" cy="194" rx="50" ry="15" fill="rgba(232,228,220,0.08)" />
            <ellipse cx="200" cy="112" rx="104" ry="20" fill="none" stroke="rgba(197,165,114,0.42)" strokeWidth="0.9" transform="rotate(-14 200 112)" />
            <text x="26" y="218" fill={accent} fontSize="9" fontFamily="monospace" letterSpacing="2">RELEASE 2027.Q1</text>
            <text x="26" y="242" fill={fg} opacity="0.88" fontSize="21" fontFamily="Georgia, serif" fontStyle="italic">Hyperion Drift</text>
          </svg>
        </div>
      );
  }
}
