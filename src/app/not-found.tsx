import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar tone="light" />
      <main style={{ minHeight: "82vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--surface-alabaster)", padding: "calc(var(--nav-height) + 3rem) var(--gutter) 5rem", textAlign: "center" }}>
        <div>
          <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>Exhibition 404</span>
          <h1 style={{ fontSize: "clamp(4rem, 12vw, 9rem)", fontWeight: 450, letterSpacing: "-0.06em", lineHeight: 0.9, marginBlock: "0.6rem" }}>
            Blank <span className="serif-accent">wall.</span>
          </h1>
          <p style={{ color: "var(--ink-stone)", maxWidth: "42ch", marginInline: "auto", marginBottom: "2rem" }}>
            The edition or gallery room you requested could not be located in the archive.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn-primary">Return Home</Link>
            <Link href="/marketplace" className="btn-outline">Explore Archive</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
