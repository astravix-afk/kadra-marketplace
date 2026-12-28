"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, Check, Lock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TemplateArtwork } from "@/components/marketplace/TemplateArtwork";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { useStore, type LocalOrder } from "@/lib/store";

function CheckoutInner() {
  const params = useSearchParams();
  const slug = params.get("template") || "aether-pulse";
  const template = getTemplateBySlug(slug) ?? TEMPLATES[0];
  const { recordLocalOrder } = useStore();
  const [completed, setCompleted] = useState<LocalOrder | null>(null);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const order = recordLocalOrder(template);
    setCompleted(order);
  };

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)", paddingTop: "calc(var(--nav-height) + 3rem)", paddingBottom: "6rem" }}>
      <div className="container" style={{ maxWidth: 1020 }}>
        <Link href={`/templates/${template.slug}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-stone)", marginBottom: "2rem" }}>
          <ArrowLeft size={13} /> Back to {template.name}
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "clamp(2rem, 5vw, 4rem)", alignItems: "start" }}>
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>
              {template.tier === "free" ? "Open Claim" : "Checkout Integration Preview"}
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 450, letterSpacing: "-0.04em", lineHeight: 1, marginTop: "0.75rem", marginBottom: "1.5rem" }}>
              {template.tier === "free" ? "Claim" : "Acquire"} <span className="serif-accent">{template.name}.</span>
            </h1>

            <div style={{ aspectRatio: "16/10", border: "1px solid var(--rule-light)", overflow: "hidden", marginBottom: "1.25rem" }}>
              <TemplateArtwork template={template} />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", paddingBlock: "0.85rem", borderTop: "1px solid var(--rule-light)", borderBottom: "1px solid var(--rule-light)", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
              <span>Edition {template.indexNumber} · v{template.version}</span>
              <strong>{template.tier === "free" ? "FREE" : `$${template.price} USD`}</strong>
            </div>
          </div>

          <div style={{ border: "1px solid var(--rule-light-strong)", backgroundColor: "var(--surface-paper)", padding: "2rem" }}>
            {completed ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--status-live)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase" }}>
                  <Check size={16} />
                  {completed.tier === "free" ? "Free Edition Claimed Locally" : "Simulated Order Recorded (No Charge)"}
                </div>
                <p style={{ color: "var(--ink-stone)", fontSize: "var(--text-sm)", lineHeight: 1.6 }}>
                  Order reference <code>{completed.id}</code> has been added to your local browser dashboard. Paid source packages remain locked until Stripe webhook fulfillment and private presigned storage are connected.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
                  <Link href="/dashboard" className="btn-primary">View Dashboard Library</Link>
                  <Link href="/marketplace" className="btn-outline">Continue Browsing</Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckout} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "flex", gap: "0.7rem", padding: "0.95rem", border: "1px solid rgba(160,92,28,0.32)", backgroundColor: "rgba(160,92,28,0.06)", fontSize: "0.8rem", lineHeight: 1.5 }}>
                  <AlertCircle size={17} style={{ flexShrink: 0, color: "var(--status-warning)", marginTop: 2 }} />
                  <span>
                    {template.tier === "free"
                      ? "Free templates claim directly into your local workspace library."
                      : "Simulated Checkout UI: no payment card is requested or charged. Connect STRIPE_SECRET_KEY & STRIPE_WEBHOOK_SECRET for real payments."}
                  </span>
                </div>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase" }}>
                  Receipt Email (Preview)
                  <input required type="email" defaultValue="studio@example.local" style={{ padding: "0.8rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#ffffff", fontFamily: "var(--font-sans)" }} />
                </label>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", paddingTop: "0.75rem", borderTop: "1px solid var(--rule-light)" }}>
                  <span>Total Due Today</span>
                  <strong style={{ fontFamily: "var(--font-mono)" }}>
                    {template.tier === "free" ? "$0.00" : `$${template.price}.00 (Simulated)`}
                  </strong>
                </div>

                <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                  {template.tier === "pro" && <Lock size={14} />}
                  {template.tier === "free" ? "Claim Free Edition Locally" : "Record Simulated Test Order"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar tone="light" />
      <Suspense fallback={<div style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)" }} />}>
        <CheckoutInner />
      </Suspense>
      <Footer />
    </>
  );
}
