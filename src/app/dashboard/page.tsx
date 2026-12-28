"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Lock, Download, LogOut } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TemplateCard } from "@/components/marketplace/TemplateCard";
import { TEMPLATES } from "@/data/templates";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { savedSlugs, orders, ownedSlugs, profile, signOutLocal, hydrated } = useStore();
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  const savedItems = TEMPLATES.filter((t) => savedSlugs.includes(t.slug));
  const ownedItems = TEMPLATES.filter((t) => ownedSlugs.includes(t.slug));

  const requestDownload = async (slug: string) => {
    setDownloadMsg("Verifying entitlement...");
    try {
      const res = await fetch(`/api/downloads/${slug}`);
      const json = await res.json();
      setDownloadMsg(`[${slug}] HTTP ${res.status} — ${json.message}`);
    } catch {
      setDownloadMsg("Request failed.");
    }
  };

  return (
    <>
      <Navbar tone="light" />
      <main style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)", paddingTop: "calc(var(--nav-height) + 3.5rem)", paddingBottom: "6rem" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1.5rem", borderBottom: "1px solid var(--rule-light)", paddingBottom: "2rem", marginBottom: "3rem" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>
                Personal Library · Local Browser Storage
              </span>
              <h1 style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)", fontWeight: 450, letterSpacing: "-0.045em", lineHeight: 0.96, marginTop: "0.7rem" }}>
                Your <span className="serif-accent">collection.</span>
              </h1>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap" }}>
              {profile ? (
                <>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--ink-stone)" }}>
                    {profile.name} ({profile.email})
                  </span>
                  <button type="button" onClick={signOutLocal} className="btn-outline">
                    <LogOut size={13} /> Sign Out
                  </button>
                </>
              ) : (
                <Link href="/auth" className="btn-outline">
                  Sign In / Register <ArrowUpRight size={13} />
                </Link>
              )}
            </div>
          </div>

          {downloadMsg && (
            <div style={{ marginBottom: "2rem", padding: "1rem 1.25rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "var(--surface-paper)", fontFamily: "var(--font-mono)", fontSize: "0.74rem", lineHeight: 1.55 }}>
              {downloadMsg}
            </div>
          )}

          {/* Saved Templates */}
          <section style={{ marginBottom: "4.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 450, letterSpacing: "-0.03em" }}>
                Saved Shortlist ({hydrated ? savedItems.length : 0})
              </h2>
              <Link href="/marketplace" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", color: "var(--accent-vermilion)" }}>
                Add More ↗
              </Link>
            </div>
            {!hydrated ? null : savedItems.length === 0 ? (
              <p style={{ color: "var(--ink-stone)", paddingBlock: "2rem", borderTop: "1px solid var(--rule-light)" }}>
                No saved templates yet. Use the bookmark icon on any gallery plate to build your shortlist.
              </p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
                {savedItems.map((tpl) => (
                  <TemplateCard key={tpl.id} template={tpl} />
                ))}
              </div>
            )}
          </section>

          {/* Acquired / Claimed Library & Downloads */}
          <section style={{ marginBottom: "4.5rem" }}>
            <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 450, letterSpacing: "-0.03em", marginBottom: "1.25rem" }}>
              Library &amp; Protected Downloads ({hydrated ? ownedItems.length : 0})
            </h2>
            <div style={{ borderTop: "1px solid var(--rule-light-strong)" }}>
              {hydrated && ownedItems.map((tpl) => (
                <div
                  key={tpl.id}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    paddingBlock: "1.2rem",
                    borderBottom: "1px solid var(--rule-light)",
                  }}
                >
                  <div>
                    <Link href={`/templates/${tpl.slug}`} style={{ fontSize: "1.15rem", fontWeight: 500 }}>
                      {tpl.name}
                    </Link>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--ink-muted)", textTransform: "uppercase" }}>
                      {tpl.tier === "pro" ? "Pro · Entitlement Gate Enforced" : "Free · Local Manifest Available"}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem" }}>
                    {tpl.status === "live-demo" && (
                      <Link href={`/preview/${tpl.slug}`} className="btn-outline" style={{ padding: "0.55rem 0.95rem", fontSize: "0.75rem" }}>
                        Preview
                      </Link>
                    )}
                    <button type="button" onClick={() => requestDownload(tpl.slug)} className="btn-primary" style={{ padding: "0.55rem 0.95rem", fontSize: "0.75rem" }}>
                      {tpl.tier === "pro" ? <Lock size={12} /> : <Download size={12} />}
                      {tpl.tier === "pro" ? "Check Entitlement" : "Download Manifest"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Order History */}
          <section>
            <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 450, letterSpacing: "-0.03em", marginBottom: "1.25rem" }}>
              Order History (Local Preview)
            </h2>
            <div style={{ overflowX: "auto", borderTop: "1px solid var(--rule-light-strong)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.86rem", minWidth: 540 }}>
                <thead>
                  <tr style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", color: "var(--ink-muted)", textAlign: "left" }}>
                    <th style={{ paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>Order ID</th>
                    <th style={{ paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>Template</th>
                    <th style={{ paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>Tier</th>
                    <th style={{ paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>Amount</th>
                    <th style={{ paddingBlock: "0.85rem", borderBottom: "1px solid var(--rule-light)" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {hydrated && orders.map((order) => (
                    <tr key={order.id}>
                      <td style={{ paddingBlock: "0.9rem", borderBottom: "1px solid var(--rule-light)", fontFamily: "var(--font-mono)", fontSize: "0.74rem" }}>{order.id}</td>
                      <td style={{ paddingBlock: "0.9rem", borderBottom: "1px solid var(--rule-light)" }}>{order.templateName}</td>
                      <td style={{ paddingBlock: "0.9rem", borderBottom: "1px solid var(--rule-light)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase" }}>{order.tier}</td>
                      <td style={{ paddingBlock: "0.9rem", borderBottom: "1px solid var(--rule-light)", fontFamily: "var(--font-mono)" }}>${order.amount}</td>
                      <td style={{ paddingBlock: "0.9rem", borderBottom: "1px solid var(--rule-light)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase", color: "var(--status-live)" }}>{order.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
