import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock, Play } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroCanvas } from "@/components/motion/HeroCanvas";
import { TemplateCard } from "@/components/marketplace/TemplateCard";
import { PRO_TEMPLATES } from "@/data/templates";

export const metadata: Metadata = {
  title: "Pro Exhibition Vault",
  description:
    "Exclusive animated websites featuring interactive 3D scenes, couture lookbook choreography, and hypercar configurators.",
};

export default function ProVaultPage() {
  const proLive = PRO_TEMPLATES.filter((t) => t.status === "live-demo");
  const proCatalog = PRO_TEMPLATES.filter((t) => t.status !== "live-demo");

  return (
    <>
      <Navbar tone="dark" />
      <main style={{ backgroundColor: "var(--surface-vault)", color: "var(--ink-bone)", minHeight: "100vh" }}>
        {/* Dramatic Vault Opening */}
        <section
          style={{
            position: "relative",
            paddingTop: "calc(var(--nav-height) + clamp(4rem, 9vw, 7.5rem))",
            paddingBottom: "clamp(3.5rem, 7vw, 6rem)",
            borderBottom: "1px solid var(--rule-dark)",
            overflow: "hidden",
          }}
        >
          <HeroCanvas mode="vault" />
          <div className="container" style={{ position: "relative", zIndex: 4 }}>
            <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
              Private Digital Exhibition · {PRO_TEMPLATES.length} Pro Editions
            </span>
            <h1
              style={{
                fontSize: "clamp(3.2rem, 8.5vw, 7.8rem)",
                fontWeight: 450,
                letterSpacing: "-0.05em",
                lineHeight: 0.9,
                marginTop: "1rem",
                maxWidth: "12ch",
              }}
            >
              The <span className="serif-accent">Pro</span> Collection.
            </h1>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", marginTop: "2.5rem" }}>
              <p style={{ color: "var(--ink-ash)", maxWidth: "54ch", lineHeight: 1.65 }}>
                Engineered for launches that cannot afford to look ordinary. Publicly preview every live interactive sandbox before acquiring a commercial single-site edition. Paid downloadable source packages are always gated server-side.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <Link href="/preview/aether-pulse" className="btn-vault-primary">
                  <Play size={13} fill="currentColor" />
                  Launch AETHER ONE (3D)
                </Link>
                <Link href="/marketplace?tier=pro" className="btn-vault-outline">
                  Filter in Gallery
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Live Playable Pro Sandboxes */}
        <section className="container" style={{ paddingBlock: "clamp(4rem, 8vw, 6.5rem)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2.5rem", borderBottom: "1px solid var(--rule-dark)", paddingBottom: "1rem" }}>
            <span className="eyebrow" style={{ color: "#7cc49b" }}>
              01 · Live Playable Pro Demos ({proLive.length})
            </span>
            <span className="mono-index" style={{ color: "var(--ink-smoke)" }}>
              Publicly Previewable
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            {proLive.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} tone="dark" priority />
            ))}
          </div>
        </section>

        {/* Entitlement Architecture Banner */}
        <section className="container" style={{ paddingBottom: "clamp(3.5rem, 7vw, 5.5rem)" }}>
          <div
            style={{
              padding: "clamp(1.75rem, 4vw, 3rem)",
              border: "1px solid rgba(197, 165, 114, 0.3)",
              backgroundColor: "rgba(255,255,255,0.02)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
              alignItems: "center",
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
                <Lock size={12} /> Protected Source Distribution
              </span>
              <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.3rem)", fontWeight: 450, letterSpacing: "-0.03em", marginTop: "0.75rem" }}>
                Public previews. Server-gated source downloads.
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <p style={{ color: "var(--ink-ash)", fontSize: "var(--text-sm)", lineHeight: 1.6 }}>
                Paid template archives are never stored in <code>/public</code>. Our <code>/api/downloads/[slug]</code> contract rejects unverified requests for Pro editions with HTTP 401/403 until Stripe webhook entitlements and private presigned object storage are configured.
              </p>
              <a href="/api/downloads/aether-pulse" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-brass)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 6 }}>
                Inspect Entitlement Gate Response <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>

        {/* Full Pro Catalog */}
        <section className="container" style={{ paddingBottom: "clamp(4.5rem, 9vw, 8rem)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2.5rem", borderBottom: "1px solid var(--rule-dark)", paddingBottom: "1rem" }}>
            <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
              02 · Pro Preview Archive ({proCatalog.length})
            </span>
            <span className="mono-index" style={{ color: "var(--ink-smoke)" }}>
              Preview Only / Coming Soon
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            {proCatalog.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} tone="dark" />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
