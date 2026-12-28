"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Download, Lock, Play } from "lucide-react";
import type { TemplateItem } from "@/data/templates";
import { useStore } from "@/lib/store";

export function TemplateDetailActions({ template }: { template: TemplateItem }) {
  const { isSaved, toggleSaved, isOwned, hydrated } = useStore();
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const saved = hydrated && isSaved(template.slug);
  const owned = hydrated && isOwned(template.slug);
  const isLive = template.status === "live-demo" || Boolean(template.externalDemoUrl);

  const handleCheckDownload = async () => {
    setChecking(true);
    setDownloadFeedback(null);
    try {
      const res = await fetch(`/api/downloads/${template.slug}`);
      const data = await res.json();
      setDownloadFeedback(`HTTP ${res.status}: ${data.message}`);
    } catch {
      setDownloadFeedback("Unable to contact download entitlement endpoint.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        {isLive ? (
          <Link href={`/preview/${template.slug}`} className={template.tier === "pro" ? "btn-vault-primary" : "btn-primary"}>
            <Play size={14} fill="currentColor" />
            Launch Live Demo
          </Link>
        ) : (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.9rem 1.4rem",
              border: "1px dashed currentColor",
              opacity: 0.65,
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {template.status === "coming-soon" ? "Demo Coming Soon" : "Preview Only Edition"}
          </span>
        )}

        <Link
          href={`/checkout?template=${template.slug}`}
          className={template.tier === "pro" ? "btn-vault-outline" : "btn-outline"}
        >
          {owned
            ? "In Library (View Checkout)"
            : template.tier === "free"
            ? "Claim Free Edition"
            : `Acquire Edition — $${template.price}`}
          <ArrowUpRight size={14} />
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved(template.slug)}
          className={template.tier === "pro" ? "btn-vault-outline" : "btn-outline"}
          aria-pressed={saved}
        >
          <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem", marginTop: "0.25rem" }}>
        <button
          type="button"
          onClick={handleCheckDownload}
          disabled={checking}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: 0.85,
            borderBottom: "1px solid currentColor",
            paddingBottom: 2,
          }}
        >
          {template.tier === "pro" ? <Lock size={12} /> : <Download size={12} />}
          {checking ? "Checking Entitlement..." : "Verify Download Gate"}
        </button>
      </div>

      {downloadFeedback && (
        <p
          role="status"
          style={{
            padding: "0.85rem 1rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            lineHeight: 1.55,
            border: "1px solid",
            borderColor: template.tier === "pro" ? "rgba(197,165,114,0.45)" : "rgba(47,93,66,0.4)",
            backgroundColor: template.tier === "pro" ? "rgba(197,165,114,0.08)" : "rgba(47,93,66,0.08)",
          }}
        >
          {downloadFeedback}
        </p>
      )}
    </div>
  );
}
