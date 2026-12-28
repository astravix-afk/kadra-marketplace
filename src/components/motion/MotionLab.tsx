"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { EASE_APERTURE, SPRING_MAGNETIC } from "@/lib/motion";
import { useStore } from "@/lib/store";
import { MagneticButton } from "./MagneticButton";
import styles from "./MotionLab.module.css";

function DisplacementWave() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const reduced = document.documentElement.getAttribute("data-reduced-motion") === "true";
      if (!reduced) phase += 0.032;

      const lines = 7;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const baseY = (h / (lines + 1)) * (i + 1);
        ctx.strokeStyle = i === 3 ? "#c84323" : "rgba(17,17,16,0.38)";
        ctx.lineWidth = i === 3 ? 1.5 : 1;

        for (let x = 0; x <= w; x += 6) {
          const normX = x / Math.max(w, 1);
          const dist = Math.abs(normX - pointerRef.current.x);
          const influence = Math.exp(-dist * dist * 16);
          const y =
            baseY +
            Math.sin(normX * 8 + phase + i * 0.55) * (6 + influence * 18) * (pointerRef.current.y - 0.15) +
            Math.cos(normX * 4 - phase * 0.7) * 3;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / Math.max(rect.width, 1),
          y: Math.max(0.25, (e.clientY - rect.top) / Math.max(rect.height, 1)),
        };
      }}
      style={{ width: "100%", height: "100%", display: "block", cursor: "crosshair" }}
      aria-label="Interactive harmonic wave displacement canvas"
    />
  );
}

export function MotionLab() {
  const { reducedMotionOverride, setReducedMotionOverride } = useStore();
  const [revealKey, setRevealKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [runnerTick, setRunnerTick] = useState(0);
  const [tracking, setTracking] = useState(-0.04);

  return (
    <section id="motion-lab" className={styles.section} aria-labelledby="motion-lab-title">
      <div className="container">
        <div className={styles.header}>
          <div className={styles.titleBlock}>
            <span className="eyebrow">
              <span style={{ color: "var(--accent-vermilion)" }}>06</span> Motion System Specimens
            </span>
            <h2 id="motion-lab-title" className={styles.heading}>
              Choreography you can <span className="serif-accent">feel</span> before you deploy.
            </h2>
            <p className={styles.sub}>
              Every KADRA template shares disciplined GPU-friendly motion physics: no gratuitous gimmicks, no scroll locks, and immediate reduced-motion support.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setReducedMotionOverride(!reducedMotionOverride)}
            className={`${styles.motionToggle} ${reducedMotionOverride ? styles.motionToggleActive : ""}`}
            aria-pressed={reducedMotionOverride}
          >
            {reducedMotionOverride ? <EyeOff size={14} /> : <Eye size={14} />}
            Reduced Motion: {reducedMotionOverride ? "ON" : "OFF"}
          </button>
        </div>

        <div className={styles.grid}>
          {/* 01 Masked Reveal */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 01</span>
              <span>CLIP-PATH</span>
            </div>
            <div className={styles.stage}>
              <div style={{ overflow: "hidden", padding: "0.25rem 0.5rem" }}>
                <motion.div
                  key={revealKey}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.78, ease: EASE_APERTURE }}
                  className={styles.maskText}
                >
                  Aperture
                </motion.div>
              </div>
            </div>
            <div>
              <h3 className={styles.specimenTitle}>Masked Typographic Reveal</h3>
              <p className={styles.specimenDesc}>Weighted vertical wipe synchronized on scroll entry.</p>
              <button
                type="button"
                className={styles.replayBtn}
                onClick={() => setRevealKey((k) => k + 1)}
              >
                <RotateCcw size={10} style={{ display: "inline", marginRight: 5 }} />
                Replay Entrance
              </button>
            </div>
          </article>

          {/* 02 Magnetic Field */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 02</span>
              <span>SPRING</span>
            </div>
            <div className={styles.stage}>
              <MagneticButton strength={0.38}>
                <span className="btn-primary" style={{ pointerEvents: "none" }}>
                  Hover &amp; Pull
                </span>
              </MagneticButton>
            </div>
            <div>
              <h3 className={styles.specimenTitle}>Magnetic Interaction</h3>
              <p className={styles.specimenDesc}>
                Spring-damped pointer attraction (<code className="mono-index">k=260, c=22</code>).
              </p>
            </div>
          </article>

          {/* 03 3D Perspective Plate */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 03</span>
              <span>PERSPECTIVE</span>
            </div>
            <div
              className={styles.stage}
              style={{ perspective: "700px" }}
              onPointerMove={(e) => {
                if (reducedMotionOverride) return;
                const r = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                setTilt({ rx: -py * 22, ry: px * 26 });
              }}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <motion.div
                className={styles.tiltCard}
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={SPRING_MAGNETIC}
              >
                <span className="mono-index" style={{ color: "var(--accent-brass)", fontSize: "0.62rem" }}>
                  PRO PLATE 04
                </span>
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.4rem" }}>
                  Spatial Depth
                </span>
              </motion.div>
            </div>
            <div>
              <h3 className={styles.specimenTitle}>3D Card Perspective</h3>
              <p className={styles.specimenDesc}>Hardware-accelerated rotateX/rotateY spatial response.</p>
            </div>
          </article>

          {/* 04 Displacement Wave Canvas */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 04</span>
              <span>CANVAS 2D</span>
            </div>
            <div className={styles.stage}>
              <DisplacementWave />
            </div>
            <div>
              <h3 className={styles.specimenTitle}>Harmonic Displacement</h3>
              <p className={styles.specimenDesc}>Move cursor across the rails to distort frequency amplitude.</p>
            </div>
          </article>

          {/* 05 Signature Easing */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 05</span>
              <span>BEZIER</span>
            </div>
            <div className={styles.stage}>
              <div className={styles.curveBar}>
                <motion.div
                  key={runnerTick}
                  className={styles.curveRunner}
                  initial={{ left: "0%" }}
                  animate={{ left: "calc(100% - 16px)" }}
                  transition={{ duration: 0.95, ease: EASE_APERTURE }}
                />
              </div>
            </div>
            <div>
              <h3 className={styles.specimenTitle}>Aperture Curve</h3>
              <p className={styles.specimenDesc}>
                <code className="mono-index">cubic-bezier(0.16, 1, 0.3, 1)</code> — rapid release, museum settle.
              </p>
              <button
                type="button"
                className={styles.replayBtn}
                onClick={() => setRunnerTick((k) => k + 1)}
              >
                <RotateCcw size={10} style={{ display: "inline", marginRight: 5 }} />
                Trigger Pulse
              </button>
            </div>
          </article>

          {/* 06 Kinetic Tracking */}
          <article className={styles.specimen}>
            <div className={styles.specimenTop}>
              <span>SPECIMEN 06</span>
              <span>TYPOGRAPHY</span>
            </div>
            <div className={styles.stage} style={{ flexDirection: "column", gap: "1rem", paddingInline: "1rem" }}>
              <div
                className={styles.kineticWord}
                style={{ letterSpacing: `${tracking}em` }}
              >
                KINETIC
              </div>
              <label style={{ width: "80%", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="sr-only">Adjust letter spacing</span>
                <input
                  type="range"
                  min={-0.08}
                  max={0.28}
                  step={0.01}
                  value={tracking}
                  onChange={(e) => setTracking(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#c84323" }}
                />
              </label>
            </div>
            <div>
              <h3 className={styles.specimenTitle}>Kinetic Tracking Axis</h3>
              <p className={styles.specimenDesc}>
                Live typographic tension (<code className="mono-index">{tracking.toFixed(2)}em</code>).
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
