"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Play } from "lucide-react";
import type { TemplateItem } from "@/data/templates";
import { CATEGORY_BY_SLUG } from "@/data/categories";
import { useStore } from "@/lib/store";
import { TemplateArtwork } from "./TemplateArtwork";
import styles from "./TemplateCard.module.css";

interface TemplateCardProps {
  template: TemplateItem;
  tone?: "light" | "dark";
  aspect?: "landscape" | "portrait";
  priority?: boolean;
}

export function TemplateCard({
  template,
  tone = "light",
  aspect = "landscape",
  priority = false,
}: TemplateCardProps) {
  const { isSaved, toggleSaved, hydrated } = useStore();
  const saved = hydrated && isSaved(template.slug);
  const category = CATEGORY_BY_SLUG.get(template.category);

  const statusLabel =
    template.status === "live-demo"
      ? "Live Demo"
      : template.status === "coming-soon"
      ? "Coming Soon"
      : "Preview Only";

  return (
    <article className={`${styles.card} ${tone === "dark" ? styles.cardDark : ""}`}>
      <div
        className={`${styles.mediaFrame} ${aspect === "portrait" ? styles.mediaFramePortrait : ""}`}
      >
        <div className={styles.topBadges}>
          <div className={styles.badgeGroup}>
            <span className={`${styles.badge} ${template.tier === "pro" ? styles.badgePro : styles.badgeFree}`}>
              {template.tier === "pro" ? "Pro" : "Free"}
            </span>
            {template.status === "live-demo" && (
              <span className={`${styles.badge} ${styles.badgeLive}`}>Live</span>
            )}
            {template.status === "coming-soon" && (
              <span className={`${styles.badge} ${styles.badgeSoon}`}>Soon</span>
            )}
          </div>

          <button
            type="button"
            className={`${styles.saveBtn} ${saved ? styles.saveBtnActive : ""}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaved(template.slug);
            }}
            aria-label={saved ? `Remove ${template.name} from saved` : `Save ${template.name}`}
            aria-pressed={saved}
          >
            <Bookmark size={14} fill={saved ? "currentColor" : "none"} strokeWidth={1.7} />
          </button>
        </div>

        <Link
          href={`/templates/${template.slug}`}
          className={styles.mediaInner}
          aria-label={`View details for ${template.name}`}
        >
          <TemplateArtwork template={template} aspect={aspect} priority={priority} />
        </Link>

        <div className={styles.mediaOverlay}>
          <div className={styles.overlayActions}>
            {template.status === "live-demo" && (
              <Link href={`/preview/${template.slug}`} className={styles.overlayBtn}>
                <Play size={11} fill="currentColor" />
                Live Preview
              </Link>
            )}
            <Link
              href={`/templates/${template.slug}`}
              className={`${styles.overlayBtn} ${styles.overlayBtnGhost}`}
            >
              Details
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.meta}>
        <div className={styles.metaTop}>
          <div className={styles.titleRow}>
            <span className={styles.indexNum}>{template.indexNumber}</span>
            <Link href={`/templates/${template.slug}`} className={styles.title}>
              {template.name}
            </Link>
          </div>
          <span className={styles.price}>
            {template.tier === "free" ? "FREE" : `$${template.price}`}
          </span>
        </div>

        <p className={styles.subtitle}>{template.subtitle}</p>

        <div className={styles.metaBottom}>
          <span>{category?.label ?? template.category}</span>
          <span className={template.status === "live-demo" ? styles.liveIndicator : ""}>
            {statusLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
