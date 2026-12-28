"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid, Maximize2, X } from "lucide-react";
import { EASE_APERTURE } from "@/lib/motion";

const FILM_STOCKS = [
  { id: "silver", label: "Ilford HP5", filter: "grayscale(100%) contrast(1.08)" },
  { id: "trix", label: "Kodak Tri-X", filter: "grayscale(100%) contrast(1.28) brightness(0.96)" },
  { id: "platinum", label: "Warm Platinum", filter: "grayscale(100%) sepia(22%) contrast(1.05)" },
  { id: "selenium", label: "Selenium Cold", filter: "grayscale(100%) hue-rotate(185deg) saturate(14%) contrast(1.12)" },
] as const;

const PLATES = [
  { id: "p1", code: "I", title: "Basalt Monoliths, Vík", year: "2026", exif: "Hasselblad 500C/M · 80mm f/11 · 4s", image: "/images/demo-sable-photo.jpg", edition: "Edition of 15 · 60×90 cm" },
  { id: "p2", code: "II", title: "Courtyard Light Study", year: "2026", exif: "Leica M6 · 35mm f/8 · 1/250s", image: "/images/demo-kuro-arch.jpg", edition: "Edition of 12 · 50×75 cm" },
  { id: "p3", code: "III", title: "Atelier Still Life", year: "2025", exif: "Mamiya RZ67 · 110mm f/5.6 · 1/60s", image: "/images/demo-verge-notes.jpg", edition: "Edition of 20 · 40×50 cm" },
  { id: "p4", code: "IV", title: "Evening Silk Curtain", year: "2025", exif: "Hasselblad 500C/M · 150mm f/4 · 1/125s", image: "/images/demo-maison-look3.jpg", edition: "Edition of 10 · 70×100 cm" },
  { id: "p5", code: "V", title: "Limestone Archway", year: "2025", exif: "Leica M6 · 50mm f/5.6 · 1/500s", image: "/images/demo-maison-look2.jpg", edition: "Edition of 15 · 50×75 cm" },
  { id: "p6", code: "VI", title: "Vessel & Cedar", year: "2024", exif: "Mamiya 7II · 65mm f/4 · 1/30s", image: "/images/tpl-omakase.jpg", edition: "Edition of 18 · 45×60 cm" },
];

export default function SablePhotoDemo() {
  const [view, setView] = useState<"exhibition" | "contact">("exhibition");
  const [stockId, setStockId] = useState<(typeof FILM_STOCKS)[number]["id"]>("silver");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const stock = FILM_STOCKS.find((s) => s.id === stockId) ?? FILM_STOCKS[0];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % PLATES.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + PLATES.length) % PLATES.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f7f6f3", color: "#121211", fontFamily: "var(--font-sans)" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          padding: "1.1rem clamp(1.25rem, 4vw, 3.5rem)",
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(18,18,17,0.1)",
          backgroundColor: "rgba(247,246,243,0.92)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", letterSpacing: "-0.02em" }}>
          Sable <span style={{ fontStyle: "italic" }}>&amp;</span> Light
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ display: "flex", gap: "0.25rem", border: "1px solid rgba(18,18,17,0.16)", padding: 2 }}>
            {FILM_STOCKS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStockId(s.id)}
                style={{
                  padding: "0.35rem 0.65rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  backgroundColor: s.id === stockId ? "#121211" : "transparent",
                  color: s.id === stockId ? "#f7f6f3" : "#4f4e4a",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setView(view === "exhibition" ? "contact" : "exhibition")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.45rem 0.85rem",
              border: "1px solid #121211",
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {view === "exhibition" ? <Grid size={12} /> : <Maximize2 size={12} />}
            {view === "exhibition" ? "Contact Sheet" : "Exhibition"}
          </button>
        </div>
      </header>

      <section style={{ padding: "clamp(2.5rem, 6vw, 5rem) clamp(1.25rem, 4vw, 3.5rem) 2.5rem", maxWidth: 1360, marginInline: "auto" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6e6c67", marginBottom: "0.85rem" }}>
          Silver Gelatin Monograph · Active Stock: {stock.label}
        </p>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.6rem, 6.5vw, 5.5rem)", fontWeight: 400, lineHeight: 0.96, letterSpacing: "-0.025em", maxWidth: "16ch" }}>
          Coastal silence, held in <span style={{ fontStyle: "italic" }}>silver halide.</span>
        </h1>
      </section>

      <main style={{ padding: "0 clamp(1.25rem, 4vw, 3.5rem) 5rem", maxWidth: 1360, marginInline: "auto" }}>
        {view === "exhibition" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(3rem, 7vw, 6rem)" }}>
            {PLATES.slice(0, 4).map((plate, idx) => (
              <figure
                key={plate.id}
                onClick={() => setLightboxIdx(idx)}
                style={{ cursor: "zoom-in", display: "flex", flexDirection: "column", gap: "0.9rem" }}
              >
                <div style={{ padding: "clamp(1rem, 3vw, 2.5rem)", backgroundColor: "#ffffff", border: "1px solid rgba(18,18,17,0.08)", boxShadow: "0 18px 50px -30px rgba(0,0,0,0.22)" }}>
                  <div style={{ aspectRatio: idx === 3 ? "4/3" : "16/10", overflow: "hidden" }}>
                    <img
                      src={plate.image}
                      alt={plate.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", filter: stock.filter, transition: "filter 0.5s ease" }}
                    />
                  </div>
                </div>
                <figcaption style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#5e5c57", letterSpacing: "0.06em" }}>
                  <span>
                    PLATE {plate.code} — <strong style={{ color: "#121211" }}>{plate.title}</strong> ({plate.year})
                  </span>
                  <span>{plate.exif}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.25rem", backgroundColor: "#141413", padding: "1.5rem" }}>
            {PLATES.map((plate, idx) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                style={{ textAlign: "left", display: "flex", flexDirection: "column", gap: "0.45rem", color: "#d5d3cd" }}
              >
                <div style={{ aspectRatio: "4/3", overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <img
                    src={plate.image}
                    alt={plate.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", filter: stock.filter, transition: "filter 0.4s ease" }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.64rem" }}>
                  <span>{String(idx + 1).padStart(2, "0")}A · {plate.title}</span>
                  <span>{plate.year}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              backgroundColor: "rgba(10,10,9,0.96)",
              color: "#f2eee6",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "1.5rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>
              <span>
                DARKROOM {String(lightboxIdx + 1).padStart(2, "0")} / {String(PLATES.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => setLightboxIdx(null)} aria-label="Close lightbox" style={{ color: "#f2eee6", padding: 6 }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", minHeight: 0, paddingBlock: "1rem" }}>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + PLATES.length) % PLATES.length)}
                aria-label="Previous plate"
                style={{ padding: 10, border: "1px solid rgba(255,255,255,0.2)", color: "#f2eee6" }}
              >
                <ChevronLeft size={18} />
              </button>
              <motion.img
                key={PLATES[lightboxIdx].id}
                src={PLATES[lightboxIdx].image}
                alt={PLATES[lightboxIdx].title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE_APERTURE }}
                style={{ maxHeight: "70vh", maxWidth: "78vw", objectFit: "contain", filter: stock.filter }}
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % PLATES.length)}
                aria-label="Next plate"
                style={{ padding: 10, border: "1px solid rgba(255,255,255,0.2)", color: "#f2eee6" }}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#b6b1a7" }}>
              <span>{PLATES[lightboxIdx].title} — {PLATES[lightboxIdx].exif}</span>
              <span>{PLATES[lightboxIdx].edition}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
