import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Monitor, Smartphone, Tablet } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TemplateArtwork } from "@/components/marketplace/TemplateArtwork";
import { TemplateCard } from "@/components/marketplace/TemplateCard";
import { TemplateDetailActions } from "@/components/marketplace/TemplateDetailActions";
import { CATEGORY_BY_SLUG } from "@/data/categories";
import { TEMPLATES, getRelatedTemplates, getTemplateBySlug } from "@/data/templates";

export async function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) return { title: "Template Not Found" };
  return {
    title: `${tpl.name} (${tpl.tier === "pro" ? `$${tpl.price} Pro` : "Free"})`,
    description: tpl.subtitle,
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  const isDark = template.tier === "pro";
  const category = CATEGORY_BY_SLUG.get(template.category);
  const related = getRelatedTemplates(template, 3);

  const surface = isDark ? "var(--surface-vault)" : "var(--surface-alabaster)";
  const ink = isDark ? "var(--ink-bone)" : "var(--ink-obsidian)";
  const muted = isDark ? "var(--ink-ash)" : "var(--ink-stone)";
  const rule = isDark ? "var(--rule-dark)" : "var(--rule-light)";
  const accent = isDark ? "var(--accent-brass)" : "var(--accent-vermilion)";

  return (
    <>
      <Navbar tone={isDark ? "dark" : "light"} />
      <main
        style={{
          backgroundColor: surface,
          color: ink,
          minHeight: "100vh",
          paddingTop: "calc(var(--nav-height) + 2.5rem)",
          paddingBottom: "clamp(4rem, 9vw, 8rem)",
        }}
      >
        <div className="container">
          {/* Breadcrumb */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: muted }}>
            <Link href={isDark ? "/pro" : "/marketplace"} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <ArrowLeft size={13} />
              Back to {isDark ? "Pro Vault" : "Gallery"}
            </Link>
            <span>
              Edition {template.indexNumber} · v{template.version}
            </span>
          </div>

          {/* Header Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "clamp(2rem, 4vw, 4rem)", alignItems: "end", paddingBottom: "2.5rem", borderBottom: `1px solid ${rule}` }}>
            <div>
              <span className="eyebrow" style={{ color: accent }}>
                {template.tier === "pro" ? "Pro Collection" : "Free Collection"} · {category?.label}
              </span>
              <h1 style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.4rem)", fontWeight: 450, letterSpacing: "-0.045em", lineHeight: 0.94, marginTop: "0.85rem" }}>
                {template.name}
              </h1>
              <p style={{ marginTop: "1.15rem", fontSize: "var(--text-lg)", color: muted, maxWidth: "44ch", lineHeight: 1.45 }}>
                {template.subtitle}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: muted, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  License Price
                </div>
                <div style={{ fontSize: "2.5rem", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
                  {template.tier === "free" ? "Free" : `$${template.price}`}
                  <span style={{ fontSize: "0.8rem", fontFamily: "var(--font-mono)", color: muted, marginLeft: "0.5rem" }}>
                    {template.tier === "free" ? "OPEN" : "USD / ONE-TIME"}
                  </span>
                </div>
              </div>
              <TemplateDetailActions template={template} />
            </div>
          </div>

          {/* Immersive Hero Preview Media */}
          <section style={{ marginTop: "2.5rem" }} aria-label="Template visual preview">
            <div style={{ aspectRatio: "16 / 9", maxHeight: "70vh", width: "100%", border: `1px solid ${rule}`, overflow: "hidden", backgroundColor: isDark ? "#131312" : "#e4ddd2" }}>
              <TemplateArtwork template={template} priority />
            </div>

            {template.galleryImages && template.galleryImages.length > 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
                {template.galleryImages.map((src, i) => (
                  <div key={src} style={{ aspectRatio: "16/10", overflow: "hidden", border: `1px solid ${rule}` }}>
                    <img src={src} alt={`${template.name} plate ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Dossier Details Grid */}
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(2rem, 4vw, 4rem)", marginTop: "clamp(3rem, 7vw, 5.5rem)", paddingTop: "2.5rem", borderTop: `1px solid ${rule}` }}>
            <div>
              <h2 className="eyebrow" style={{ color: accent, marginBottom: "1rem" }}>
                Overview &amp; Direction
              </h2>
              <p style={{ lineHeight: 1.7, color: muted, marginBottom: "1.5rem" }}>{template.description}</p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: muted, lineHeight: 1.6 }}>
                <strong style={{ color: ink }}>ART DIRECTION:</strong> {template.artDirection}
              </p>

              <div style={{ display: "flex", gap: "0.65rem", marginTop: "1.5rem", alignItems: "center" }}>
                <span className="mono-index" style={{ color: muted }}>PALETTE</span>
                {template.palette.map((hex) => (
                  <span key={hex} title={hex} style={{ width: 24, height: 24, backgroundColor: hex, border: `1px solid ${rule}` }} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="eyebrow" style={{ color: accent, marginBottom: "1rem" }}>
                Included Features &amp; Motion
              </h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem", borderTop: `1px solid ${rule}` }}>
                {template.features.map((feat) => (
                  <li key={feat} style={{ paddingBlock: "0.6rem", borderBottom: `1px solid ${rule}`, fontSize: "var(--text-sm)" }}>
                    {feat}
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow" style={{ color: muted, marginTop: "1.75rem", marginBottom: "0.75rem" }}>
                Motion Signatures
              </h3>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "var(--text-sm)", color: muted }}>
                {template.motionHighlights.map((m) => (
                  <li key={m}>— {m}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <h2 className="eyebrow" style={{ color: accent, marginBottom: "1rem" }}>
                  Technology &amp; Performance
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.25rem" }}>
                  {template.techStack.map((tech) => (
                    <span key={tech} style={{ padding: "0.3rem 0.65rem", border: `1px solid ${rule}`, fontFamily: "var(--font-mono)", fontSize: "0.68rem" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ borderTop: `1px solid ${rule}` }}>
                  {[
                    ["Frame Target", template.metrics.fpsTarget],
                    ["Lighthouse Est.", template.metrics.lighthouseEstimate],
                    ["Bundle Profile", template.metrics.bundleProfile],
                    ["Published", template.publishedAt],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", paddingBlock: "0.55rem", borderBottom: `1px solid ${rule}`, fontSize: "0.82rem" }}>
                      <span style={{ color: muted }}>{k}</span>
                      <span className="mono-index">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="eyebrow" style={{ color: accent, marginBottom: "0.85rem" }}>
                  Responsive Preview Modes
                </h2>
                <div style={{ display: "flex", gap: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: muted }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Monitor size={14} /> 1440px</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Tablet size={14} /> 768px</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Smartphone size={14} /> 390px</span>
                </div>
              </div>

              <div>
                <h2 className="eyebrow" style={{ color: accent, marginBottom: "0.75rem" }}>
                  Licensing
                </h2>
                <p style={{ fontSize: "var(--text-sm)", color: muted, lineHeight: 1.6 }}>
                  <strong style={{ color: ink }}>Personal:</strong> {template.license.personal}<br />
                  <strong style={{ color: ink }}>Commercial:</strong> {template.license.commercial}<br />
                  <strong style={{ color: ink }}>Attribution:</strong> {template.license.attribution}
                </p>
              </div>
            </div>
          </section>

          {/* Related Templates */}
          <section style={{ marginTop: "clamp(4rem, 9vw, 7rem)", paddingTop: "2.5rem", borderTop: `1px solid ${rule}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2rem" }}>
              <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 450, letterSpacing: "-0.03em" }}>
                Related <span className="serif-accent">editions</span>
              </h2>
              <Link href="/marketplace" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: accent }}>
                All 24 Templates ↗
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "clamp(1.5rem, 2.6vw, 2.25rem)" }}>
              {related.map((item) => (
                <TemplateCard key={item.id} template={item} tone={isDark ? "dark" : "light"} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
