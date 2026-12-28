"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag, X } from "lucide-react";
import { EASE_APERTURE } from "@/lib/motion";

const LOOKS = [
  {
    id: "look-01",
    number: "01",
    title: "Robe Drapée Ivoire",
    chapter: "Act I · Dawn",
    price: 4200,
    fabric: "Double-faced Lyon raw mulberry silk, hand-rolled hems",
    image: "/images/demo-maison-solene.jpg",
    sizes: ["FR 34", "FR 36", "FR 38", "FR 40"],
  },
  {
    id: "look-02",
    number: "02",
    title: "Manteau Voûte",
    chapter: "Act II · Stone",
    price: 3650,
    fabric: "Brushed Biella virgin cashmere & horn buttons",
    image: "/images/demo-maison-look2.jpg",
    sizes: ["FR 34", "FR 36", "FR 38", "FR 40"],
  },
  {
    id: "look-03",
    number: "03",
    title: "Cape Plissée Obsidienne",
    chapter: "Act III · Dusk",
    price: 5400,
    fabric: "Sunburst micro-pleated Japanese silk taffeta",
    image: "/images/demo-maison-look3.jpg",
    sizes: ["FR 36", "FR 38", "FR 40"],
  },
];

export default function MaisonSoleneDemo() {
  const [selectedLook, setSelectedLook] = useState<(typeof LOOKS)[number] | null>(null);
  const [selectedSize, setSelectedSize] = useState("FR 36");
  const [bag, setBag] = useState<Array<{ look: (typeof LOOKS)[number]; size: string }>>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [salonOpen, setSalonOpen] = useState(false);
  const [salonBooked, setSalonBooked] = useState(false);

  const addToBag = (look: (typeof LOOKS)[number], size: string) => {
    setBag((prev) => [...prev, { look, size }]);
    setSelectedLook(null);
    setBagOpen(true);
  };

  const subtotal = bag.reduce((sum, entry) => sum + entry.look.price, 0);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#171311", color: "#f3eee6", fontFamily: "var(--font-sans)" }}>
      {/* Top Bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          padding: "1.15rem clamp(1.25rem, 4vw, 3.5rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(243,238,230,0.12)",
          backgroundColor: "rgba(23,19,17,0.88)",
          backdropFilter: "blur(12px)",
        }}
      >
        <button
          type="button"
          onClick={() => {
            setSalonBooked(false);
            setSalonOpen(true);
          }}
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c9b296" }}
        >
          Private Salon
        </button>

        <span style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", letterSpacing: "0.06em" }}>
          MAISON <span style={{ fontStyle: "italic" }}>Solène</span>
        </span>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#f3eee6" }}
        >
          <ShoppingBag size={14} />
          Bag ({bag.length})
        </button>
      </header>

      {/* Editorial Opening */}
      <section style={{ padding: "clamp(3rem, 6vw, 5.5rem) clamp(1.25rem, 4vw, 3.5rem)", maxWidth: 1440, marginInline: "auto" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.24em", color: "#b89f82", textTransform: "uppercase", marginBottom: "1rem" }}>
            Automne / Hiver — Paris
          </p>
          <h1 style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "clamp(2.8rem, 8vw, 7rem)", lineHeight: 0.92, letterSpacing: "-0.02em" }}>
            Sculpted in <span style={{ fontStyle: "italic" }}>shadow &amp; silk.</span>
          </h1>
        </div>

        {/* Lookbook Triptych */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "clamp(1.25rem, 2.5vw, 2.25rem)" }}>
          {LOOKS.map((look, i) => (
            <motion.article
              key={look.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: EASE_APERTURE }}
              style={{ display: "flex", flexDirection: "column", gap: "0.9rem", cursor: "pointer" }}
              onClick={() => {
                setSelectedLook(look);
                setSelectedSize(look.sizes[0]);
              }}
            >
              <div style={{ aspectRatio: "3/4", overflow: "hidden", border: "1px solid rgba(243,238,230,0.14)", backgroundColor: "#211c19" }}>
                <img
                  src={look.image}
                  alt={look.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%", transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid rgba(243,238,230,0.14)", paddingBottom: "0.65rem" }}>
                <div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#b89f82", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                    {look.chapter}
                  </span>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", fontWeight: 400, marginTop: "0.15rem" }}>
                    {look.title}
                  </h2>
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#d4c3af" }}>
                  €{look.price.toLocaleString()}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Cream Editorial Interlude */}
      <section style={{ backgroundColor: "#f2ece2", color: "#1c1714", padding: "clamp(3.5rem, 8vw, 6.5rem) clamp(1.25rem, 4vw, 3.5rem)", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#7f6b56", marginBottom: "1rem" }}>
          Rue Saint-Honoré · Atelier 04
        </p>
        <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.6rem, 3.6vw, 2.9rem)", lineHeight: 1.25, maxWidth: "28ch", marginInline: "auto" }}>
          &ldquo;Every silhouette begins as an unhurried dialogue between drape, bone structure, and afternoon light.&rdquo;
        </p>
        <button
          type="button"
          onClick={() => {
            setSalonBooked(false);
            setSalonOpen(true);
          }}
          style={{ marginTop: "2rem", padding: "0.85rem 1.8rem", backgroundColor: "#1c1714", color: "#f2ece2", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
        >
          Request Private Fitting
        </button>
      </section>

      {/* Garment Dossier Drawer */}
      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLook(null)}
            style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "rgba(10,8,7,0.7)", display: "flex", justifyContent: "flex-end" }}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(460px, 100%)", height: "100%", overflowY: "auto", backgroundColor: "#f2ece2", color: "#1c1714", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.5rem" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7f6b56" }}>
                    LOOK {selectedLook.number} · {selectedLook.chapter}
                  </span>
                  <button type="button" onClick={() => setSelectedLook(null)} aria-label="Close garment drawer">
                    <X size={18} />
                  </button>
                </div>
                <div style={{ aspectRatio: "3/4", overflow: "hidden", marginBottom: "1.25rem" }}>
                  <img src={selectedLook.image} alt={selectedLook.title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
                </div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", fontWeight: 400 }}>{selectedLook.title}</h2>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem", marginBlock: "0.35rem 1rem" }}>€{selectedLook.price.toLocaleString()}</div>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#4f463e", marginBottom: "1.25rem" }}>{selectedLook.fabric}</p>

                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                  {selectedLook.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: "0.5rem 0.9rem",
                        border: "1px solid #1c1714",
                        backgroundColor: selectedSize === size ? "#1c1714" : "transparent",
                        color: selectedSize === size ? "#f2ece2" : "#1c1714",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => addToBag(selectedLook, selectedSize)}
                style={{ width: "100%", padding: "0.95rem", backgroundColor: "#1c1714", color: "#f2ece2", fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
              >
                Add to Atelier Bag
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "rgba(10,8,7,0.7)", display: "flex", justifyContent: "flex-end" }}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_APERTURE }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(400px, 100%)", height: "100%", backgroundColor: "#171311", color: "#f3eee6", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b89f82" }}>Atelier Bag</span>
                  <button type="button" onClick={() => setBagOpen(false)} style={{ color: "#f3eee6" }} aria-label="Close bag"><X size={18} /></button>
                </div>
                {bag.length === 0 ? (
                  <p style={{ color: "#9c9184", fontSize: "0.9rem" }}>Select any runway look to inspect fabric notes and add pieces to your bag.</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {bag.map((entry, idx) => (
                      <div key={idx} style={{ display: "flex", gap: "0.9rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(243,238,230,0.1)" }}>
                        <img src={entry.look.image} alt={entry.look.title} style={{ width: 64, height: 84, objectFit: "cover" }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}>{entry.look.title}</div>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#b89f82" }}>{entry.size} · €{entry.look.price.toLocaleString()}</div>
                        </div>
                        <button type="button" onClick={() => setBag((prev) => prev.filter((_, i) => i !== idx))} style={{ color: "#8e8478", fontSize: "0.7rem" }}>Remove</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ borderTop: "1px solid rgba(243,238,230,0.14)", paddingTop: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", marginBottom: "0.6rem" }}>
                  <span>Subtotal</span>
                  <span>€{subtotal.toLocaleString()}</span>
                </div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#8e8478" }}>LOOKBOOK DEMO STATE ONLY</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Salon Modal */}
      <AnimatePresence>
        {salonOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSalonOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 110, backgroundColor: "rgba(10,8,7,0.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.25rem" }}
          >
            <div onClick={(e) => e.stopPropagation()} style={{ width: "min(440px, 100%)", backgroundColor: "#f2ece2", color: "#1c1714", padding: "2.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.6rem" }}>Private Salon</span>
                <button type="button" onClick={() => setSalonOpen(false)} aria-label="Close salon modal"><X size={18} /></button>
              </div>
              {salonBooked ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <Check size={20} color="#2f5d42" />
                  <p>Appointment preview saved. No real reservation email is sent in demo mode.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSalonBooked(true); }} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <input required placeholder="Guest Name" style={{ padding: "0.8rem", border: "1px solid rgba(28,23,20,0.28)", backgroundColor: "#fbf8f3" }} />
                  <input required type="email" placeholder="Email Address" style={{ padding: "0.8rem", border: "1px solid rgba(28,23,20,0.28)", backgroundColor: "#fbf8f3" }} />
                  <button type="submit" style={{ padding: "0.9rem", backgroundColor: "#1c1714", color: "#f2ece2", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>Confirm Request</button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
