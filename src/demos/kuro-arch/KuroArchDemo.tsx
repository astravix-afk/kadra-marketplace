"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { EASE_APERTURE } from "@/lib/motion";

const PROJECTS = [
  {
    id: "kyoto-house",
    code: "01",
    title: "House of Slit Light",
    location: "Sakyo-ku, Kyoto",
    year: "2026",
    area: "412 m²",
    materials: "Board-formed architectural concrete, smoked cedar, black basalt pool",
    description:
      "A contemplative courtyard residence organized around a single 40 cm roof aperture that tracks solar noon across raw poured-concrete walls.",
    specs: [
      { label: "Concrete Grade", value: "Exposed C40 Architectural" },
      { label: "Reflecting Basin", value: "14.2 m × 4.8 m Basalt" },
      { label: "Solar Orientation", value: "178° South-Axial" },
    ],
  },
  {
    id: "naoshima-hall",
    code: "02",
    title: "Quiet Pavilion IV",
    location: "Kagawa Prefecture",
    year: "2025",
    area: "680 m²",
    materials: "Cast-in-place limestone aggregate, bronze mullions, raked gravel",
    description:
      "Subterranean exhibition hall anchored beneath a coastal ridge, admitting only diffused northern sky light across six silent viewing chambers.",
    specs: [
      { label: "Ceiling Height", value: "6.4 m Monolithic Clear Span" },
      { label: "Glazing", value: "Low-Iron Triple Acoustic" },
      { label: "Thermal Mass", value: "Passive Geothermal" },
    ],
  },
  {
    id: "zurich-chapel",
    code: "03",
    title: "Limmat Reflection Studio",
    location: "Zürich, Switzerland",
    year: "2024",
    area: "295 m²",
    materials: "Troweled lime plaster, brushed Douglas fir, raw granite plinth",
    description:
      "An acoustic chamber and private library positioned above the river bank, pairing Swiss drafting restraint with tactile Japanese timber joinery.",
    specs: [
      { label: "Timber Span", value: "Unjointed 9.8 m Fir Beams" },
      { label: "Acoustic Decay", value: "RT60 0.82 Seconds" },
      { label: "Daylight Ratio", value: "1:18 Clerestory Slit" },
    ],
  },
];

export default function KuroArchDemo() {
  const [viewMode, setViewMode] = useState<"photo" | "blueprint">("photo");
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");

  const active = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#eceae5",
        color: "#1b1b19",
        fontFamily: "var(--font-sans)",
      }}
    >
      {/* Top Minimal Architectural Bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.1rem clamp(1.25rem, 4vw, 3.5rem)",
          borderBottom: "1px solid rgba(27,27,25,0.14)",
          backgroundColor: "rgba(236,234,229,0.9)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem" }}>
          <span style={{ fontWeight: 600, letterSpacing: "0.08em", fontSize: "0.88rem", textTransform: "uppercase" }}>
            Kuroda Atelier
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#68655e" }}>
            KYOTO · ZÜRICH
          </span>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem", fontSize: "0.8rem" }}>
          <a href="#works" style={{ color: "#4c4943" }}>Works</a>
          <a href="#materials" style={{ color: "#4c4943" }}>Materials</a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setInquiryOpen(true);
            }}
            style={{
              padding: "0.5rem 0.95rem",
              border: "1px solid #1b1b19",
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Commission
          </button>
        </nav>
      </header>

      {/* Hero Split */}
      <section
        style={{
          padding: "clamp(3rem, 7vw, 6rem) clamp(1.25rem, 4vw, 3.5rem) clamp(2.5rem, 5vw, 4rem)",
          borderBottom: "1px solid rgba(27,27,25,0.14)",
        }}
      >
        <div style={{ maxWidth: 1400, marginInline: "auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", marginBottom: "2.5rem" }}>
            <div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#68655e", textTransform: "uppercase", marginBottom: "0.85rem" }}>
                Architecture &amp; Light — Monograph 2026
              </p>
              <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 6.2rem)", fontWeight: 400, letterSpacing: "-0.045em", lineHeight: 0.95 }}>
                Silence poured in <br />
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>raw concrete.</span>
              </h1>
            </div>

            <div style={{ display: "inline-flex", border: "1px solid rgba(27,27,25,0.28)", padding: 3 }}>
              {(["photo", "blueprint"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  style={{
                    padding: "0.5rem 1rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    backgroundColor: viewMode === m ? "#1b1b19" : "transparent",
                    color: viewMode === m ? "#eceae5" : "#1b1b19",
                    transition: "all 0.25s ease",
                  }}
                >
                  {m === "photo" ? "Elevation Photo" : "Blueprint Grid"}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              position: "relative",
              aspectRatio: "16 / 9",
              maxHeight: "68vh",
              width: "100%",
              overflow: "hidden",
              border: "1px solid rgba(27,27,25,0.2)",
              backgroundColor: "#141d29",
            }}
          >
            <AnimatePresence mode="wait">
              {viewMode === "photo" ? (
                <motion.img
                  key="photo"
                  src="/images/demo-kuro-arch.jpg"
                  alt="House of Slit Light concrete courtyard"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE_APERTURE }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <motion.div
                  key="blueprint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#17202b",
                    color: "#dbe5f0",
                    padding: "clamp(1.25rem, 3vw, 2.5rem)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      backgroundColor: "#0e2238",
                      color: "#ffffff",
                    }}
                  >
                    <svg
                      viewBox="0 0 900 420"
                      preserveAspectRatio="xMidYMid meet"
                      style={{ width: "100%", height: "100%", display: "block" }}
                      aria-label="Architectural floor plan blueprint drawing"
                    >
                      {Array.from({ length: 19 }).map((_, i) => (
                        <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="420" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                      ))}
                      {Array.from({ length: 9 }).map((_, i) => (
                        <line key={`h-${i}`} x1="0" y1={i * 50} x2="900" y2={i * 50} stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                      ))}
                      <rect x="130" y="65" width="640" height="290" fill="rgba(255,255,255,0.06)" stroke="#ffffff" strokeWidth="3.2" />
                      <rect x="260" y="130" width="380" height="160" fill="rgba(240,186,106,0.16)" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 5" />
                      <line x1="130" y1="210" x2="260" y2="210" stroke="#ffffff" strokeWidth="2.4" />
                      <line x1="640" y1="210" x2="770" y2="210" stroke="#ffffff" strokeWidth="2.4" />
                      <line x1="450" y1="65" x2="450" y2="130" stroke="#f0ba6a" strokeWidth="3.2" />
                      <circle cx="450" cy="210" r="36" fill="none" stroke="#f0ba6a" strokeWidth="1.8" strokeDasharray="5 4" />
                      <text x="148" y="98" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="monospace" letterSpacing="1.2">WALL A · 400MM POURED CONCRETE</text>
                      <text x="305" y="215" fill="#f0ba6a" fontSize="15" fontWeight="bold" fontFamily="monospace" letterSpacing="1.4">REFLECTING POOL 14.2M × 4.8M</text>
                      <text x="148" y="336" fill="#dce8f5" fontSize="12" fontWeight="bold" fontFamily="monospace" letterSpacing="1">SCALE 1:100 · DWG NO. KR-2026-01 · SLIT APERTURE 400MM</text>
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Interactive Works Ledger */}
      <section
        id="works"
        style={{
          padding: "clamp(3rem, 7vw, 6rem) clamp(1.25rem, 4vw, 3.5rem)",
          maxWidth: 1400,
          marginInline: "auto",
        }}
      >
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#68655e", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          Selected Works — Click to Inspect Dossier
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "3rem", alignItems: "start" }}>
          <div style={{ borderTop: "1px solid rgba(27,27,25,0.22)" }}>
            {PROJECTS.map((project) => {
              const selected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    paddingBlock: "1.4rem",
                    borderBottom: "1px solid rgba(27,27,25,0.14)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "1rem",
                    opacity: selected ? 1 : 0.52,
                    paddingLeft: selected ? "0.75rem" : "0",
                    transition: "all 0.3s ease",
                  }}
                >
                  <span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", marginRight: "0.85rem", color: "#68655e" }}>
                      {project.code}
                    </span>
                    <span style={{ fontSize: "1.35rem", letterSpacing: "-0.025em" }}>{project.title}</span>
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#68655e" }}>
                    {project.year}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE_APERTURE }}
              style={{
                border: "1px solid rgba(27,27,25,0.16)",
                backgroundColor: "#f4f2ee",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#68655e", textTransform: "uppercase", marginBottom: "1rem" }}>
                <span>{active.location}</span>
                <span>{active.area}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", fontWeight: 400, letterSpacing: "-0.03em", marginBottom: "0.85rem" }}>
                {active.title}
              </h2>
              <p style={{ color: "#4e4b45", lineHeight: 1.65, marginBottom: "1.75rem" }}>{active.description}</p>

              <div id="materials" style={{ borderTop: "1px solid rgba(27,27,25,0.14)" }}>
                {active.specs.map((s) => (
                  <div
                    key={s.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "1rem",
                      paddingBlock: "0.75rem",
                      borderBottom: "1px solid rgba(27,27,25,0.1)",
                      fontSize: "0.86rem",
                    }}
                  >
                    <span style={{ color: "#68655e" }}>{s.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(27,27,25,0.14)", padding: "2rem clamp(1.25rem, 4vw, 3.5rem)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#68655e" }}>
        <span>KURODA ATELIER — LIVE FREE DEMO TEMPLATE</span>
        <button type="button" onClick={() => setInquiryOpen(true)} style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#1b1b19" }}>
          Initiate Studio Brief <ArrowUpRight size={12} />
        </button>
      </footer>

      {/* Commission Drawer */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, backgroundColor: "rgba(20,20,18,0.52)", zIndex: 100, display: "flex", justifyContent: "flex-end" }}
            onClick={() => setInquiryOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(440px, 100%)", backgroundColor: "#eceae5", height: "100%", padding: "2.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Commission Inquiry
                  </span>
                  <button type="button" onClick={() => setInquiryOpen(false)} aria-label="Close drawer">
                    <X size={18} />
                  </button>
                </div>

                {submitted ? (
                  <div style={{ paddingBlock: "3rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div style={{ width: 40, height: 40, border: "1px solid #2f5d42", color: "#2f5d42", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Check size={18} />
                    </div>
                    <h3 style={{ fontSize: "1.6rem", fontWeight: 400, letterSpacing: "-0.025em" }}>Brief recorded in demo mode.</h3>
                    <p style={{ color: "#57534d", fontSize: "0.9rem", lineHeight: 1.6 }}>
                      Thank you, {formName}. In production, this form connects to your studio CRM or email endpoint.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.78rem", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                      Full Name
                      <input
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Kenji Takahashi"
                        style={{ padding: "0.85rem", border: "1px solid rgba(27,27,25,0.28)", backgroundColor: "#f7f6f2", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
                      />
                    </label>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.78rem", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                      Email Address
                      <input
                        required
                        type="email"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="name@domain.com"
                        style={{ padding: "0.85rem", border: "1px solid rgba(27,27,25,0.28)", backgroundColor: "#f7f6f2", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
                      />
                    </label>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.78rem", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                      Site Location &amp; Program
                      <textarea
                        rows={4}
                        placeholder="Private residence, coastal plot, target 2027..."
                        style={{ padding: "0.85rem", border: "1px solid rgba(27,27,25,0.28)", backgroundColor: "#f7f6f2", fontFamily: "var(--font-sans)", fontSize: "0.95rem", resize: "vertical" }}
                      />
                    </label>
                    <button
                      type="submit"
                      style={{ marginTop: "0.5rem", padding: "0.95rem", backgroundColor: "#1b1b19", color: "#eceae5", fontFamily: "var(--font-mono)", fontSize: "0.74rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                    >
                      Submit Brief
                    </button>
                  </form>
                )}
              </div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#68655e" }}>
                DEMO PREVIEW · NO DATA LEAVES YOUR BROWSER
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
