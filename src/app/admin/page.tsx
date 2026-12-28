"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CATEGORIES } from "@/data/categories";
import { TEMPLATES, type TemplateItem } from "@/data/templates";
import { getPublicIntegrationStatuses } from "@/config/integrations";
import { useStore } from "@/lib/store";

export default function AdminPage() {
  const { draftTemplates, addDraftTemplate, removeDraftTemplate, hydrated } = useStore();
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  const [tier, setTier] = useState<"free" | "pro">("pro");
  const [price, setPrice] = useState(149);
  const [subtitle, setSubtitle] = useState("");
  const [externalUrl, setExternalUrl] = useState("");

  const integrations = getPublicIntegrationStatuses();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const item: TemplateItem = {
      id: `draft-${Date.now()}`,
      slug,
      indexNumber: String(TEMPLATES.length + draftTemplates.length + 1).padStart(2, "0"),
      name: name.trim(),
      subtitle: subtitle.trim() || "Draft template added via Curator Studio.",
      category,
      tier,
      price: tier === "free" ? 0 : price,
      status: externalUrl.trim() ? "live-demo" : "preview-only",
      publishedAt: new Date().toISOString().slice(0, 10),
      version: "0.1.0",
      description: "Local draft entry stored in browser storage for marketplace preview.",
      artDirection: "Custom curator draft.",
      palette: ["#f2eee6", "#111110", "#c84323"],
      artworkVariant: "swiss-saas",
      externalDemoUrl: externalUrl.trim() || undefined,
      features: ["Configurable template registry entry", "Ready for external live demo URL"],
      motionHighlights: ["Aperture reveal choreography"],
      techStack: ["Next.js 16", "TypeScript"],
      pagesIncluded: ["Home"],
      license: { personal: "Draft", commercial: "Draft", attribution: "Optional" },
      metrics: { fpsTarget: "60 fps", lighthouseEstimate: "Pending", bundleProfile: "Draft" },
    };
    addDraftTemplate(item);
    setName("");
    setSubtitle("");
    setExternalUrl("");
  };

  return (
    <>
      <Navbar tone="light" />
      <main style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)", paddingTop: "calc(var(--nav-height) + 3.5rem)", paddingBottom: "6rem" }}>
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>
            Curator Studio · Template Management
          </span>
          <h1 style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)", fontWeight: 450, letterSpacing: "-0.045em", lineHeight: 0.96, marginTop: "0.7rem", marginBottom: "0.85rem" }}>
            Catalog &amp; <span className="serif-accent">Integrations.</span>
          </h1>
          <p style={{ color: "var(--ink-stone)", maxWidth: "60ch", marginBottom: "3rem" }}>
            Add draft entries locally (immediately visible in the Marketplace Explorer) or connect external live demo URLs. Permanent registry changes live in <code>src/data/templates.ts</code>.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
            {/* Add Local Draft Form */}
            <form onSubmit={handleAdd} style={{ border: "1px solid var(--rule-light-strong)", backgroundColor: "var(--surface-paper)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 500, letterSpacing: "-0.02em" }}>Add Local Draft Listing</h2>
              <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                Template Name
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Solstice Studio" style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff", fontFamily: "var(--font-sans)" }} />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                Subtitle
                <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Architectural gallery & interactive monograph" style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff", fontFamily: "var(--font-sans)" }} />
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                  Category
                  <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff" }}>
                    {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                  </select>
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                  Tier
                  <select value={tier} onChange={(e) => setTier(e.target.value as "free" | "pro")} style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff" }}>
                    <option value="free">Free</option>
                    <option value="pro">Pro</option>
                  </select>
                </label>
              </div>
              {tier === "pro" && (
                <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                  Price (USD)
                  <input type="number" min={19} value={price} onChange={(e) => setPrice(Number(e.target.value))} style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff" }} />
                </label>
              )}
              <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.66rem", textTransform: "uppercase" }}>
                External Demo URL (Optional)
                <input type="url" value={externalUrl} onChange={(e) => setExternalUrl(e.target.value)} placeholder="https://demo.example.com" style={{ padding: "0.75rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#fff", fontFamily: "var(--font-sans)" }} />
              </label>
              <button type="submit" className="btn-primary">
                <Plus size={14} /> Add Draft to Gallery
              </button>
            </form>

            {/* Drafts & External Integrations Readiness */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 500, marginBottom: "0.9rem" }}>
                  Active Local Drafts ({hydrated ? draftTemplates.length : 0})
                </h2>
                <div style={{ borderTop: "1px solid var(--rule-light-strong)" }}>
                  {hydrated && draftTemplates.length === 0 ? (
                    <p style={{ paddingBlock: "1rem", color: "var(--ink-muted)", fontSize: "0.86rem" }}>No local drafts yet.</p>
                  ) : (
                    hydrated && draftTemplates.map((d) => (
                      <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>
                        <div>
                          <div style={{ fontWeight: 500 }}>{d.name}</div>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--ink-muted)" }}>
                            {d.tier.toUpperCase()} · {d.category}
                          </div>
                        </div>
                        <button type="button" onClick={() => removeDraftTemplate(d.slug)} aria-label={`Delete ${d.name}`} style={{ color: "var(--accent-vermilion)", padding: 6 }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 500, marginBottom: "0.9rem" }}>
                  External Production Integrations
                </h2>
                <div style={{ borderTop: "1px solid var(--rule-light-strong)" }}>
                  {integrations.map((intg) => (
                    <div key={intg.id} style={{ paddingBlock: "1rem", borderBottom: "1px solid var(--rule-light)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem" }}>
                        <strong style={{ fontSize: "0.92rem" }}>{intg.name}</strong>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", textTransform: "uppercase", color: intg.configured ? "var(--status-live)" : "var(--status-warning)" }}>
                          {intg.configured ? "Configured" : "Local Preview"}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.8rem", color: "var(--ink-stone)", marginTop: "0.3rem", lineHeight: 1.5 }}>{intg.localBehavior}</p>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--ink-muted)", marginTop: "0.35rem" }}>
                        ENV: {intg.envKeys.join(", ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
