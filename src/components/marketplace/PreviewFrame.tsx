"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Monitor, RotateCw, Smartphone, Tablet } from "lucide-react";
import type { TemplateItem } from "@/data/templates";
import { TemplateArtwork } from "./TemplateArtwork";
import styles from "./PreviewFrame.module.css";

type ViewportMode = "desktop" | "tablet" | "mobile";

interface PreviewFrameProps {
  template: TemplateItem;
}

export function PreviewFrame({ template }: PreviewFrameProps) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [reloadKey, setReloadKey] = useState(0);

  const demoUrl = template.externalDemoUrl || `/demo/${template.slug}`;
  const isLive = template.status === "live-demo" || Boolean(template.externalDemoUrl);

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.left}>
          <Link href={`/templates/${template.slug}`} className={styles.backLink}>
            <ArrowLeft size={13} />
            <span className={styles.hideSmall}>Return</span>
          </Link>
          <div className={styles.titleMeta}>
            <span className={styles.tplName}>{template.name}</span>
            <span className={`${styles.tierTag} ${template.tier === "free" ? styles.tierTagFree : ""}`}>
              {template.tier === "pro" ? `PRO · $${template.price}` : "FREE"}
            </span>
          </div>
        </div>

        {isLive && (
          <div className={styles.devices} role="group" aria-label="Preview viewport size">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`${styles.deviceBtn} ${viewport === "desktop" ? styles.deviceBtnActive : ""}`}
              aria-pressed={viewport === "desktop"}
            >
              <Monitor size={13} />
              1440
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`${styles.deviceBtn} ${viewport === "tablet" ? styles.deviceBtnActive : ""}`}
              aria-pressed={viewport === "tablet"}
            >
              <Tablet size={13} />
              768
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`${styles.deviceBtn} ${viewport === "mobile" ? styles.deviceBtnActive : ""}`}
              aria-pressed={viewport === "mobile"}
            >
              <Smartphone size={13} />
              390
            </button>
          </div>
        )}

        <div className={styles.right}>
          {isLive && (
            <>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className={styles.toolBtn}
                aria-label="Reload preview"
              >
                <RotateCw size={12} />
                <span className={styles.hideSmall}>Reload</span>
              </button>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.toolBtn} ${styles.hideSmall}`}
              >
                Open Tab
                <ExternalLink size={12} />
              </a>
            </>
          )}
          <Link
            href={template.tier === "free" ? `/checkout?template=${template.slug}` : `/checkout?template=${template.slug}`}
            className={`${styles.toolBtn} ${styles.actionBtn}`}
          >
            {template.tier === "free" ? "Claim Free" : `Acquire $${template.price}`}
          </Link>
        </div>
      </header>

      <div className={`${styles.canvasArea} ${viewport !== "desktop" || !isLive ? styles.canvasAreaFramed : ""}`}>
        {isLive ? (
          <div
            className={[
              styles.iframeShell,
              viewport === "tablet" ? styles.iframeShellTablet : "",
              viewport === "mobile" ? styles.iframeShellMobile : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <iframe
              key={reloadKey}
              src={demoUrl}
              title={`Interactive live preview of ${template.name}`}
              className={styles.iframe}
              allow="fullscreen"
            />
          </div>
        ) : (
          <div className={styles.previewOnlyCard}>
            <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
              {template.status === "coming-soon" ? "Coming Soon" : "Preview Only Edition"}
            </span>
            <h1 style={{ fontSize: "var(--text-2xl)", fontWeight: 450, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
              {template.name} is currently exhibiting as a visual specification.
            </h1>
            <div style={{ aspectRatio: "16/10", border: "1px solid var(--rule-dark)", overflow: "hidden" }}>
              <TemplateArtwork template={template} />
            </div>
            <p style={{ color: "var(--ink-ash)", lineHeight: 1.6 }}>
              To remain transparent, only completed multi-section experiences open an interactive sandbox. Explore our six fully playable live demos right now, or return to the template dossier.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/marketplace?status=live-demo" className="btn-vault-primary">
                Browse 6 Live Demos
              </Link>
              <Link href={`/templates/${template.slug}`} className="btn-vault-outline">
                Back to Dossier
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
