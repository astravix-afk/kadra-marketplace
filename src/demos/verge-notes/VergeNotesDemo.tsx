"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Minus, Plus, X } from "lucide-react";
import { EASE_APERTURE } from "@/lib/motion";

const CASES = [
  {
    id: "c1",
    year: "2026",
    client: "Nordic Sound Labs",
    role: "Product Direction & System",
    impact: "+44% direct flagship conversion",
    summary:
      "Redesigned the digital launch system and web configurator for an acoustic engineering collective in Copenhagen, replacing cluttered spec tables with quiet editorial pacing.",
  },
  {
    id: "c2",
    year: "2025",
    client: "Helvetia Typography",
    role: "Editorial Commerce",
    impact: "3.1× average trial download rate",
    summary:
      "Crafted a specimen-first foundry storefront pairing responsive variable-font playgrounds with frictionless enterprise licensing calculators.",
  },
  {
    id: "c3",
    year: "2024",
    client: "Monocle Archive Tooling",
    role: "Interface Architecture",
    impact: "48k daily readers, 0.9s LCP",
    summary:
      "Built an ultra-calm reading and archive interface engineered for long-form cultural journalism across tablet and mobile reading sessions.",
  },
];

const ESSAYS = [
  {
    id: "e1",
    title: "Why quiet interfaces outlast loud trends",
    date: "Nov 2026",
    readTime: "4 min",
    body: [
      "The loudest websites rarely survive twelve months of daily use. Visual volume competes with the product's own voice, turning every landing page into a billboard screaming for attention.",
      "Across a decade directing flagship web systems, the highest-performing work consistently relied on restraint: generous vertical rhythm, disciplined serif/sans contrast, and one unmistakable motion signature.",
      "When you remove decorative clutter, every scroll reveal and hover state suddenly carries weight. Motion stops decorating the interface and starts explaining its hierarchy.",
    ],
  },
  {
    id: "e2",
    title: "Choreographing scroll without hijacking the reader",
    date: "Sep 2026",
    readTime: "5 min",
    body: [
      "The quickest way to alienate a careful reader is taking away their scrollbar inertia. Scroll-linked storytelling should feel like turning heavy cotton book pages—responsive to every millimeter of input.",
      "Keep parallax displacements subtle, honor prefers-reduced-motion as a first-class design constraint, and ensure every section reads clearly even if JavaScript pauses halfway.",
    ],
  },
];

export default function VergeNotesDemo() {
  const [scrollPct, setScrollPct] = useState(0);
  const [openCase, setOpenCase] = useState("c1");
  const [activeEssay, setActiveEssay] = useState<(typeof ESSAYS)[number] | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("julian@mercer.studio");
    } catch {
      // Fallback visual feedback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f2eee8", color: "#181715", fontFamily: "var(--font-sans)" }}>
      {/* Live Reading Progress Rail */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 60, backgroundColor: "rgba(24,23,21,0.08)" }}>
        <div style={{ height: "100%", width: `${scrollPct}%`, backgroundColor: "#b08d55", transition: "width 0.1s linear" }} />
      </div>

      <header style={{ maxWidth: 980, marginInline: "auto", padding: "2rem clamp(1.25rem, 4vw, 2rem)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 600, letterSpacing: "-0.025em", fontSize: "0.95rem" }}>Julian Mercer</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#6e695f", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Design Director · Zürich
        </span>
      </header>

      <main style={{ maxWidth: 980, marginInline: "auto", padding: "clamp(2rem, 6vw, 4.5rem) clamp(1.25rem, 4vw, 2rem) 5rem" }}>
        <section style={{ marginBottom: "clamp(3rem, 7vw, 5.5rem)" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#9c7b43", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Independent Practice · Available Q1 2027
          </p>
          <h1 style={{ fontSize: "clamp(2.4rem, 5.8vw, 4.75rem)", fontWeight: 450, letterSpacing: "-0.04em", lineHeight: 1.02, marginBottom: "2rem" }}>
            Crafting <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>durable</span> digital products and editorial systems.
          </h1>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem", alignItems: "center" }}>
            <div style={{ aspectRatio: "16/10", overflow: "hidden", border: "1px solid rgba(24,23,21,0.14)" }}>
              <img src="/images/demo-verge-notes.jpg" alt="Julian Mercer studio flatlay" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <p style={{ color: "#4e4a43", lineHeight: 1.68 }}>
                Over the past eleven years I have partnered with founders, hardware engineers, and cultural institutions to translate complex work into calm, unmistakably authored websites.
              </p>
              <button
                type="button"
                onClick={copyEmail}
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  padding: "0.78rem 1.25rem",
                  backgroundColor: copied ? "#2f5d42" : "#181715",
                  color: "#f2eee8",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.06em",
                  transition: "background-color 0.25s ease",
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied: julian@mercer.studio" : "Copy julian@mercer.studio"}
              </button>
            </div>
          </div>
        </section>

        {/* Case Study Accordion */}
        <section style={{ marginBottom: "clamp(3rem, 7vw, 5.5rem)" }}>
          <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6e695f", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
            Selected Impact
          </h2>
          <div style={{ borderTop: "1px solid rgba(24,23,21,0.22)" }}>
            {CASES.map((c) => {
              const isOpen = openCase === c.id;
              return (
                <div key={c.id} style={{ borderBottom: "1px solid rgba(24,23,21,0.14)" }}>
                  <button
                    type="button"
                    onClick={() => setOpenCase(isOpen ? "" : c.id)}
                    style={{ width: "100%", paddingBlock: "1.35rem", display: "grid", gridTemplateColumns: "4rem 1fr auto", gap: "1rem", alignItems: "center", textAlign: "left" }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6e695f" }}>{c.year}</span>
                    <span style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.55rem)", fontWeight: 500, letterSpacing: "-0.025em" }}>{c.client}</span>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_APERTURE }}
                        style={{ overflow: "hidden" }}
                      >
                        <div style={{ paddingLeft: "clamp(0rem, 8vw, 5rem)", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#9c7b43", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                            {c.role} · {c.impact}
                          </span>
                          <p style={{ color: "#4e4a43", lineHeight: 1.65, maxWidth: "60ch" }}>{c.summary}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Essays Archive */}
        <section>
          <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6e695f", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
            Writing &amp; Field Notes
          </h2>
          <div style={{ borderTop: "1px solid rgba(24,23,21,0.22)" }}>
            {ESSAYS.map((essay) => (
              <button
                key={essay.id}
                type="button"
                onClick={() => setActiveEssay(essay)}
                style={{
                  width: "100%",
                  paddingBlock: "1.3rem",
                  borderBottom: "1px solid rgba(24,23,21,0.14)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "1rem",
                  textAlign: "left",
                }}
              >
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.3rem, 2.4vw, 1.8rem)" }}>{essay.title}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#6e695f", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  {essay.date} · {essay.readTime} <ArrowUpRight size={13} />
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <AnimatePresence>
        {activeEssay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEssay(null)}
            style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "rgba(24,23,21,0.5)", display: "flex", justifyContent: "flex-end" }}
          >
            <motion.article
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(560px, 100%)", height: "100%", overflowY: "auto", backgroundColor: "#faf7f2", padding: "2.5rem" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#9c7b43", textTransform: "uppercase" }}>
                  {activeEssay.date} · {activeEssay.readTime} read
                </span>
                <button type="button" onClick={() => setActiveEssay(null)} aria-label="Close essay">
                  <X size={18} />
                </button>
              </div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 3.5vw, 2.7rem)", lineHeight: 1.08, marginBottom: "1.75rem" }}>
                {activeEssay.title}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", color: "#3d3933", lineHeight: 1.75 }}>
                {activeEssay.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
