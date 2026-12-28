"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { EASE_APERTURE } from "@/lib/motion";

const PAINTS = [
  { id: "obsidian", name: "Obsidian Satin", swatch: "#262626", filter: "none", weightMod: 0 },
  { id: "arctic", name: "Arctic Slate", swatch: "#7c8791", filter: "brightness(1.12) saturate(0.4) hue-rotate(175deg)", weightMod: 4 },
  { id: "amber", name: "Burnished Amber", swatch: "#b86b35", filter: "sepia(28%) saturate(1.35) brightness(1.04)", weightMod: 8 },
] as const;

const MODES = [
  { id: "tour", label: "Tour", sprint: "2.4 s", downforce: "540 kg", range: "620 km", speed: 1.0 },
  { id: "track", label: "Track Aero", sprint: "1.9 s", downforce: "980 kg", range: "445 km", speed: 2.35 },
  { id: "endurance", label: "Endurance", sprint: "2.7 s", downforce: "390 kg", range: "710 km", speed: 0.65 },
] as const;

function WindTunnelCanvas({ speedFactor }: { speedFactor: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 180;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, w, h);
      t += 0.045 * speedFactor;

      const lines = 11;
      for (let i = 0; i < lines; i++) {
        const yBase = (h / (lines + 1)) * (i + 1);
        ctx.beginPath();
        ctx.strokeStyle = i === 5 || i === 6 ? "#d4793c" : `rgba(242,238,230,${0.12 + (i % 3) * 0.08})`;
        ctx.lineWidth = i === 5 ? 1.5 : 0.9;
        for (let x = 0; x <= w; x += 6) {
          const n = x / w;
          // Car silhouette bump curve centered around x=0.48
          const bump = Math.exp(-Math.pow((n - 0.48) * 5.2, 2)) * (i < 7 ? -34 : -8);
          const flow = Math.sin(n * 10 - t * 3 + i * 0.4) * (2.5 * speedFactor);
          const y = yBase + bump * (1 - Math.abs(i - 5) * 0.09) + flow;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [speedFactor]);

  return <canvas ref={ref} style={{ width: "100%", height: 170, display: "block" }} />;
}

export default function VortexGtDemo() {
  const [paintId, setPaintId] = useState<(typeof PAINTS)[number]["id"]>("obsidian");
  const [modeId, setModeId] = useState<(typeof MODES)[number]["id"]>("track");
  const [carbonAero, setCarbonAero] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [reserved, setReserved] = useState(false);

  const paint = PAINTS.find((p) => p.id === paintId) ?? PAINTS[0];
  const mode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  const baseWeight = 1480 + paint.weightMod - (carbonAero ? 42 : 0);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a09", color: "#f2eee6", fontFamily: "var(--font-sans)" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          padding: "1.1rem clamp(1.25rem, 4vw, 3.5rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(242,238,230,0.1)",
          backgroundColor: "rgba(10,10,9,0.9)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.65rem" }}>
          <span style={{ fontWeight: 600, letterSpacing: "0.24em", fontSize: "0.84rem" }}>VALKEN</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#d4793c" }}>GT-R</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setReserved(false);
            setModalOpen(true);
          }}
          style={{ padding: "0.52rem 1.05rem", backgroundColor: "#d4793c", color: "#0a0a09", fontFamily: "var(--font-mono)", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          Allocate Build
        </button>
      </header>

      <main style={{ maxWidth: 1440, marginInline: "auto", padding: "clamp(2rem, 5vw, 4rem) clamp(1.25rem, 4vw, 3.5rem) 5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1.5rem", marginBottom: "2rem" }}>
          <div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.18em", color: "#d4793c", textTransform: "uppercase", marginBottom: "0.65rem" }}>
              Nordic Electric Hypercar · Series 001/120
            </p>
            <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 6.2rem)", fontWeight: 450, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
              Precision at <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>392 km/h.</span>
            </h1>
          </div>

          <div style={{ display: "flex", gap: "1.75rem", fontFamily: "var(--font-mono)" }}>
            {[
              ["0—100", mode.sprint],
              ["Downforce", mode.downforce],
              ["Range", mode.range],
              ["Mass", `${baseWeight} kg`],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: "0.62rem", color: "#8d887e", textTransform: "uppercase" }}>{k}</div>
                <div style={{ fontSize: "1.25rem", color: "#f2eee6", marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Image */}
        <div style={{ position: "relative", aspectRatio: "16/9", maxHeight: "64vh", width: "100%", overflow: "hidden", border: "1px solid rgba(242,238,230,0.14)", backgroundColor: "#050504" }}>
          <img
            src="/images/demo-vortex-gt.jpg"
            alt="Valken GT-R hypercar studio render"
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: paint.filter, transition: "filter 0.6s cubic-bezier(0.16,1,0.3,1)" }}
          />
          <div style={{ position: "absolute", bottom: "1rem", left: "1rem", padding: "0.45rem 0.75rem", backgroundColor: "rgba(10,10,9,0.78)", border: "1px solid rgba(242,238,230,0.18)", fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {paint.name} · {mode.label} · {carbonAero ? "Carbon Track Pack" : "Standard Aero"}
          </div>
        </div>

        {/* Interactive Configurator Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem", marginTop: "2rem", padding: "1.5rem", border: "1px solid rgba(242,238,230,0.12)", backgroundColor: "#111110" }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#8d887e", textTransform: "uppercase", marginBottom: "0.75rem" }}>Exterior Finish</div>
            <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              {PAINTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaintId(p.id)}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.45rem 0.75rem", border: "1px solid", borderColor: paintId === p.id ? "#d4793c" : "rgba(242,238,230,0.16)", fontSize: "0.76rem" }}
                >
                  <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: p.swatch }} />
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#8d887e", textTransform: "uppercase", marginBottom: "0.75rem" }}>Drive &amp; Aero Mode</div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeId(m.id)}
                  style={{ padding: "0.45rem 0.85rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase", backgroundColor: modeId === m.id ? "#f2eee6" : "transparent", color: modeId === m.id ? "#0a0a09" : "#f2eee6", border: "1px solid rgba(242,238,230,0.22)" }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#8d887e", textTransform: "uppercase" }}>Chassis Option</div>
            <label style={{ display: "flex", alignItems: "center", gap: "0.65rem", cursor: "pointer", fontSize: "0.85rem" }}>
              <input type="checkbox" checked={carbonAero} onChange={(e) => setCarbonAero(e.target.checked)} style={{ accentColor: "#d4793c", width: 16, height: 16 }} />
              Carbon Track Pack (-42 kg)
            </label>
          </div>
        </div>

        {/* Live Wind Tunnel Simulation */}
        <section style={{ marginTop: "2.5rem", border: "1px solid rgba(242,238,230,0.12)", backgroundColor: "#0e0e0d", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.85rem" }}>
            <span style={{ color: "#d4793c" }}>CFD Streamline Simulation · {mode.label}</span>
            <span style={{ color: "#9a9489" }}>Peak Downforce {mode.downforce}</span>
          </div>
          <WindTunnelCanvas speedFactor={mode.speed} />
        </section>
      </main>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.25rem" }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(440px, 100%)", backgroundColor: "#141412", border: "1px solid rgba(242,238,230,0.2)", padding: "2rem" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#d4793c", letterSpacing: "0.12em", textTransform: "uppercase" }}>Build Sheet Summary</span>
                <button type="button" onClick={() => setModalOpen(false)} style={{ color: "#f2eee6" }} aria-label="Close modal"><X size={18} /></button>
              </div>
              {reserved ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <Check size={20} color="#7cc49b" />
                  <p style={{ color: "#d5cfc3" }}>Build configuration saved in preview mode. No deposit was charged.</p>
                </div>
              ) : (
                <>
                  <div style={{ fontSize: "0.9rem", color: "#d5cfc3", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    <div>Paint: {paint.name}</div>
                    <div>Aero Profile: {mode.label} ({mode.downforce})</div>
                    <div>Mass: {baseWeight} kg</div>
                  </div>
                  <button type="button" onClick={() => setReserved(true)} style={{ width: "100%", padding: "0.9rem", backgroundColor: "#d4793c", color: "#0a0a09", fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    Hold Demo Allocation
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
