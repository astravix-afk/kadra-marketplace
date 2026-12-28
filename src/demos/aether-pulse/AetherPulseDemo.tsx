"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { EASE_APERTURE, prefersReducedMotion } from "@/lib/motion";

const FINISHES = [
  { id: "bronze", name: "Champagne Bronze", hex: "#b89566", metalHex: 0xc5a572, price: 1190 },
  { id: "obsidian", name: "Obsidian Titanium", hex: "#2f2f2e", metalHex: 0x3b3b39, price: 1190 },
  { id: "silver", name: "Raw Aluminum", hex: "#c8c9c4", metalHex: 0xd0d0cc, price: 1240 },
] as const;

const SOUND_MODES = [
  { id: "reference", label: "Studio Reference", freq: 1.0, amp: 20, desc: "Flat 5 Hz – 48 kHz phase-coherent response." },
  { id: "anc", label: "Adaptive ANC -44dB", freq: 0.45, amp: 8, desc: "Dual-phase cancellation isolates low-band floor." },
  { id: "spatial", label: "Spatial Transparency", freq: 1.75, amp: 32, desc: "Binaural head-tracking field for open presence." },
] as const;

function AcousticSculpture3D({ colorHex }: { colorHex: number }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.setHex(colorHex);
    }
  }, [colorHex]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || prefersReducedMotion()) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;

    try {
      const w = host.clientWidth || 480;
      const h = host.clientHeight || 400;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
      camera.position.set(0, 0.4, 7.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      host.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const ringMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        metalness: 0.92,
        roughness: 0.24,
      });
      materialRef.current = ringMat;

      const darkMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a19,
        metalness: 0.65,
        roughness: 0.45,
      });

      // Outer CNC milled driver ring
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.18, 32, 96), ringMat);
      group.add(outerRing);

      // Inner acoustic baffle torus
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.08, 24, 80), darkMat);
      innerRing.position.z = 0.28;
      group.add(innerRing);

      // Suspended diaphragm sphere slice
      const diaphragm = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.08, 64), darkMat);
      diaphragm.rotation.x = Math.PI / 2;
      diaphragm.position.z = -0.25;
      group.add(diaphragm);

      // Copper voice-coil halo
      const coilMat = new THREE.MeshStandardMaterial({
        color: 0xb97445,
        metalness: 0.9,
        roughness: 0.28,
      });
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.055, 20, 64), coilMat);
      coil.position.z = 0.56;
      group.add(coil);

      const keyLight = new THREE.DirectionalLight(0xfff1dc, 3.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc5a572, 2.0);
      rimLight.position.set(-5, -2, 2);
      scene.add(rimLight);

      scene.add(new THREE.AmbientLight(0xffffff, 0.35));

      let targetX = 0.2;
      let targetY = -0.3;
      const onPointer = (e: PointerEvent) => {
        targetY = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 1.1;
        targetX = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.65;
      };
      const onResize = () => {
        if (!host || !renderer) return;
        const nw = host.clientWidth || 480;
        const nh = host.clientHeight || 400;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };

      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      const clock = new THREE.Clock();
      const loop = () => {
        raf = window.requestAnimationFrame(loop);
        const t = clock.getElapsedTime();
        group.rotation.y += (targetY + Math.sin(t * 0.5) * 0.22 - group.rotation.y) * 0.04;
        group.rotation.x += (targetX + Math.cos(t * 0.35) * 0.1 - group.rotation.x) * 0.04;
        innerRing.position.z = 0.28 + Math.sin(t * 1.2) * 0.1;
        coil.position.z = 0.58 + Math.sin(t * 1.2 + 0.8) * 0.14;
        renderer?.render(scene, camera);
      };
      loop();

      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("resize", onResize);
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      };
    } catch {
      renderer?.dispose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={hostRef} style={{ width: "100%", height: "100%", minHeight: 340 }} aria-label="Interactive 3D CNC Acoustic Driver Sculpture" />;
}

function FrequencyCanvas({ freq, amp }: { freq: number; amp: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let phase = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 160;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, w, h);
      phase += 0.035;

      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        ctx.strokeStyle = layer === 0 ? "#c5a572" : `rgba(241,237,228,${0.18 + layer * 0.07})`;
        ctx.lineWidth = layer === 0 ? 1.8 : 1;
        for (let x = 0; x <= w; x += 4) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const y = h / 2 + Math.sin(norm * 14 * freq + phase + layer * 0.8) * amp * env * (1 - layer * 0.14);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [freq, amp]);

  return <canvas ref={ref} style={{ width: "100%", height: 150, display: "block" }} />;
}

export default function AetherPulseDemo() {
  const [finishId, setFinishId] = useState<(typeof FINISHES)[number]["id"]>("bronze");
  const [exploded, setExploded] = useState(false);
  const [soundId, setSoundId] = useState<(typeof SOUND_MODES)[number]["id"]>("reference");
  const [bagOpen, setBagOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [engraving, setEngraving] = useState("KDR-01");

  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const sound = SOUND_MODES.find((s) => s.id === soundId) ?? SOUND_MODES[0];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#080807", color: "#f1ede4", fontFamily: "var(--font-sans)" }}>
      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.1rem clamp(1.25rem, 4vw, 3.5rem)",
          borderBottom: "1px solid rgba(241,237,228,0.1)",
          backgroundColor: "rgba(8,8,7,0.88)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontWeight: 600, letterSpacing: "0.22em", fontSize: "0.85rem" }}>AETHER</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#c5a572" }}>ONE</span>
        </div>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#f1ede4",
            color: "#080807",
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <ShoppingBag size={13} />
          Reserve ({qty})
        </button>
      </header>

      {/* Hero Stage */}
      <section style={{ padding: "clamp(3rem, 7vw, 6rem) clamp(1.25rem, 4vw, 3.5rem)", maxWidth: 1400, marginInline: "auto" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.14em", color: "#c5a572", textTransform: "uppercase", marginBottom: "1rem" }}>
            Spatial Acoustic Reference · Series&nbsp;01
          </p>
          <h1 style={{ fontSize: "clamp(3rem, 9vw, 8.2rem)", fontWeight: 450, letterSpacing: "-0.055em", lineHeight: 0.88 }}>
            Silence, <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>sculpted.</span>
          </h1>
        </div>

        {/* Toggle between Hero & Exploded Engineering View */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
          <div style={{ display: "inline-flex", border: "1px solid rgba(241,237,228,0.22)", padding: 3 }}>
            <button
              type="button"
              onClick={() => setExploded(false)}
              style={{ padding: "0.5rem 1.2rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", backgroundColor: !exploded ? "#c5a572" : "transparent", color: !exploded ? "#080807" : "#f1ede4" }}
            >
              Assembled Form
            </button>
            <button
              type="button"
              onClick={() => setExploded(true)}
              style={{ padding: "0.5rem 1.2rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", backgroundColor: exploded ? "#c5a572" : "transparent", color: exploded ? "#080807" : "#f1ede4" }}
            >
              Exploded Driver
            </button>
          </div>
        </div>

        <div style={{ position: "relative", aspectRatio: "16/9", maxHeight: "66vh", width: "100%", overflow: "hidden", border: "1px solid rgba(241,237,228,0.12)", backgroundColor: "#050504" }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={exploded ? "exploded" : "assembled"}
              src={exploded ? "/images/demo-aether-detail.jpg" : "/images/demo-aether-pulse.jpg"}
              alt={exploded ? "Exploded CNC acoustic driver" : "AETHER ONE headphones"}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: EASE_APERTURE }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: finishId === "silver" ? "saturate(0.18) brightness(1.1)" : finishId === "obsidian" ? "saturate(0.1) contrast(1.08)" : "none",
                transition: "filter 0.5s ease",
              }}
            />
          </AnimatePresence>
        </div>

        {/* Finish Swatches */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(241,237,228,0.12)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#9a9489", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Finish: <strong style={{ color: "#f1ede4" }}>{finish.name}</strong>
            </span>
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFinishId(f.id)}
                aria-label={`Select ${f.name}`}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  backgroundColor: f.hex,
                  border: finishId === f.id ? "2px solid #f1ede4" : "1px solid rgba(255,255,255,0.22)",
                  outline: finishId === f.id ? "2px solid #c5a572" : "none",
                  outlineOffset: 2,
                }}
              />
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", color: "#c5a572" }}>
              ${finish.price.toLocaleString()}
            </span>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              style={{ padding: "0.8rem 1.4rem", backgroundColor: "#c5a572", color: "#080807", fontFamily: "var(--font-mono)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}
            >
              Reserve Edition
            </button>
          </div>
        </div>
      </section>

      {/* Live 3D Acoustic Ring Sculpture + Specs */}
      <section style={{ borderTop: "1px solid rgba(241,237,228,0.1)", padding: "clamp(3rem, 7vw, 6rem) clamp(1.25rem, 4vw, 3.5rem)", maxWidth: 1400, marginInline: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "center" }}>
          <div style={{ height: 380, border: "1px solid rgba(197,165,114,0.22)", backgroundColor: "#0e0e0c" }}>
            <AcousticSculpture3D colorHex={finish.metalHex} />
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#c5a572", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
              Live Three.js Core · Move Pointer to Orbit
            </p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 450, letterSpacing: "-0.04em", lineHeight: 1.02, marginBottom: "1.2rem" }}>
              50 mm CNC-milled <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>carbon diaphragm.</span>
            </h2>
            <p style={{ color: "#9a9489", lineHeight: 1.65, marginBottom: "1.75rem" }}>
              Each earcup houses a suspended neodymium voice coil inside a bead-blasted titanium ring matching your selected studio finish.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", borderTop: "1px solid rgba(241,237,228,0.12)", paddingTop: "1.25rem" }}>
              {[
                ["Frequency", "5 Hz — 48 kHz"],
                ["Battery", "42 Hours ANC"],
                ["Weight", "318 g Titanium"],
                ["Driver", "50 mm Carbon"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#767168", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontSize: "1.1rem", marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sound Modes Canvas Visualizer */}
      <section style={{ borderTop: "1px solid rgba(241,237,228,0.1)", padding: "clamp(3rem, 7vw, 5.5rem) clamp(1.25rem, 4vw, 3.5rem)", maxWidth: 1400, marginInline: "auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1.5rem", marginBottom: "1.5rem" }}>
          <div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#c5a572", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Acoustic Field Monitor
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 450, letterSpacing: "-0.035em", marginTop: "0.5rem" }}>
              {sound.label}
            </h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {SOUND_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSoundId(m.id)}
                style={{
                  padding: "0.55rem 0.95rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.66rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  border: "1px solid",
                  borderColor: m.id === soundId ? "#c5a572" : "rgba(241,237,228,0.2)",
                  color: m.id === soundId ? "#080807" : "#f1ede4",
                  backgroundColor: m.id === soundId ? "#c5a572" : "transparent",
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ border: "1px solid rgba(241,237,228,0.12)", backgroundColor: "#0c0c0b", padding: "1.5rem" }}>
          <FrequencyCanvas freq={sound.freq} amp={sound.amp} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#9a9489", marginTop: "0.75rem" }}>
            {sound.desc}
          </p>
        </div>
      </section>

      {/* Reserve Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "rgba(0,0,0,0.68)", display: "flex", justifyContent: "flex-end" }}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(430px, 100%)", height: "100%", backgroundColor: "#111110", borderLeft: "1px solid rgba(241,237,228,0.14)", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c5a572" }}>
                    Reservation Bag (Demo)
                  </span>
                  <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" style={{ color: "#f1ede4" }}>
                    <X size={18} />
                  </button>
                </div>

                <div style={{ display: "flex", gap: "1rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(241,237,228,0.12)" }}>
                  <img src="/images/demo-aether-pulse.jpg" alt="AETHER ONE" style={{ width: 90, height: 64, objectFit: "cover" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>AETHER ONE</div>
                    <div style={{ fontSize: "0.8rem", color: "#9a9489" }}>{finish.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.65rem" }}>
                      <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 24, height: 24, border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={12} /></button>
                      <span className="mono-index">{qty}</span>
                      <button type="button" onClick={() => setQty(qty + 1)} style={{ width: 24, height: 24, border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={12} /></button>
                    </div>
                  </div>
                </div>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginTop: "1.5rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", color: "#9a9489" }}>
                  Optional Headband Engraving
                  <input
                    maxLength={8}
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value.toUpperCase())}
                    style={{ padding: "0.75rem", backgroundColor: "#1b1a18", border: "1px solid rgba(241,237,228,0.2)", color: "#f1ede4", fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}
                  />
                </label>
              </div>

              <div style={{ borderTop: "1px solid rgba(241,237,228,0.14)", paddingTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}>
                  <span>Estimated Total</span>
                  <span style={{ color: "#c5a572" }}>${(finish.price * qty).toLocaleString()}</span>
                </div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#78736a" }}>
                  LIVE TEMPLATE DEMO — NO REAL ORDER IS PLACED.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
