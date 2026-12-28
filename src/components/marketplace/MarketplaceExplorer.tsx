"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, RotateCcw } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { TEMPLATES, type TemplateItem } from "@/data/templates";
import { useStore } from "@/lib/store";
import { EASE_APERTURE } from "@/lib/motion";
import { TemplateCard } from "./TemplateCard";
import styles from "./MarketplaceExplorer.module.css";

type TierFilter = "all" | "free" | "pro";
type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export function MarketplaceExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { draftTemplates, hydrated } = useStore();

  const initialTier = (searchParams.get("tier") as TierFilter) || "all";
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialLive = searchParams.get("status") === "live-demo";

  const [tier, setTier] = useState<TierFilter>(
    ["all", "free", "pro"].includes(initialTier) ? initialTier : "all"
  );
  const [category, setCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState<string>(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [liveOnly, setLiveOnly] = useState<boolean>(initialLive);
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  // Sync URL query params cleanly if navigated from header/footer links
  useEffect(() => {
    const paramTier = searchParams.get("tier");
    const paramCat = searchParams.get("category");
    if (paramTier === "free" || paramTier === "pro") setTier(paramTier);
    else if (!paramTier) setTier("all");
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const allTemplates = useMemo<TemplateItem[]>(() => {
    if (!hydrated || draftTemplates.length === 0) return TEMPLATES;
    return [...draftTemplates, ...TEMPLATES];
  }, [draftTemplates, hydrated]);

  const triggerFilterPulse = () => {
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 160);
  };

  const handleTierChange = (next: TierFilter) => {
    setTier(next);
    triggerFilterPulse();
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("tier");
    else params.set("tier", next);
    router.replace(`/marketplace${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  };

  const handleCategoryChange = (slug: string) => {
    setCategory(slug);
    triggerFilterPulse();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allTemplates.filter((item) => {
      if (tier !== "all" && item.tier !== tier) return false;
      if (category !== "all" && item.category !== category) return false;
      if (liveOnly && item.status !== "live-demo") return false;
      if (q) {
        const hay = `${item.name} ${item.subtitle} ${item.description} ${item.category} ${item.techStack.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "newest":
        sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price || Number(a.indexNumber) - Number(b.indexNumber));
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price || Number(a.indexNumber) - Number(b.indexNumber));
        break;
      case "featured":
      default:
        sorted.sort((a, b) => {
          const score = (t: TemplateItem) =>
            (t.status === "live-demo" ? 10 : 0) + (t.featured ? 5 : 0) + (t.tier === "pro" ? 1 : 0);
          return score(b) - score(a);
        });
        break;
    }
    return sorted;
  }, [allTemplates, tier, category, query, sortBy, liveOnly]);

  const resetFilters = () => {
    setTier("all");
    setCategory("all");
    setQuery("");
    setSortBy("featured");
    setLiveOnly(false);
    router.replace("/marketplace", { scroll: false });
  };

  const liveCount = allTemplates.filter((t) => t.status === "live-demo").length;
  const freeCount = allTemplates.filter((t) => t.tier === "free").length;
  const proCount = allTemplates.filter((t) => t.tier === "pro").length;

  return (
    <main className={styles.explorer}>
      <div className="container">
        <header className={styles.hero}>
          <div>
            <span className="eyebrow">
              <span style={{ color: "var(--accent-vermilion)" }}>INDEX</span> Curated Gallery
            </span>
            <h1 className={styles.heading}>
              The <span className="serif-accent">Archive</span>
            </h1>
          </div>

          <p className={styles.lead}>
            Browse {allTemplates.length} independently art-directed website editions across 15 disciplines. Six complete interactive sites are live to explore immediately; remaining listings are transparently marked Preview Only or Coming Soon.
          </p>

          <div className={styles.statsRow}>
            <div>
              <span className={styles.statNum}>{freeCount}</span>
              Free
            </div>
            <div>
              <span className={styles.statNum}>{proCount}</span>
              Pro
            </div>
            <div>
              <span className={styles.statNum}>{liveCount}</span>
              Live Demos
            </div>
          </div>
        </header>

        <section aria-label="Marketplace filters">
          <div className={styles.toolbar}>
            <div className={styles.searchWrap}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <label htmlFor="marketplace-search" className="sr-only">
                Search templates
              </label>
              <input
                id="marketplace-search"
                type="search"
                placeholder="Search name, discipline, or stack (e.g. Three.js)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.searchInput}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className={styles.clearBtn}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className={styles.controlsRight}>
              <div className={styles.tierSwitch} role="group" aria-label="Collection tier filter">
                {(["all", "free", "pro"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleTierChange(option)}
                    className={`${styles.tierBtn} ${tier === option ? styles.tierBtnActive : ""}`}
                    aria-pressed={tier === option}
                  >
                    {option === "all" ? "All" : option === "free" ? "Free" : "Pro"}
                  </button>
                ))}
              </div>

              <label htmlFor="marketplace-sort" className="sr-only">
                Sort templates
              </label>
              <select
                id="marketplace-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  triggerFilterPulse();
                }}
                className={styles.select}
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>
            </div>
          </div>

          <div className={styles.categoryRail} role="tablist" aria-label="Categories">
            <button
              type="button"
              role="tab"
              aria-selected={category === "all"}
              onClick={() => handleCategoryChange("all")}
              className={`${styles.catChip} ${category === "all" ? styles.catChipActive : ""}`}
            >
              All 15 Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={category === cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`${styles.catChip} ${category === cat.slug ? styles.catChipActive : ""}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className={styles.resultBar}>
            <span>
              Showing <strong style={{ color: "var(--ink-obsidian)" }}>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "edition" : "editions"}
            </span>

            <label className={styles.liveToggle}>
              <input
                type="checkbox"
                checked={liveOnly}
                onChange={(e) => {
                  setLiveOnly(e.target.checked);
                  triggerFilterPulse();
                }}
                style={{ accentColor: "#2f5d42", width: 15, height: 15 }}
              />
              Live Demos Only ({liveCount})
            </label>
          </div>
        </section>

        {isFiltering ? (
          <div className={styles.grid} aria-busy="true" aria-label="Filtering gallery">
            {Array.from({ length: Math.min(6, Math.max(3, filtered.length)) }).map((_, i) => (
              <div key={i} className={styles.skeletonCard} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>
              0 Matches Found
            </span>
            <h2 className={styles.emptyTitle}>No editions match your current curation.</h2>
            <p className={styles.emptyDesc}>
              Try widening your tier filter, switching off Live Demos Only, or clearing your search query.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary">
              <RotateCcw size={14} />
              Reset Gallery Filters
            </button>
          </div>
        ) : (
          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, delay: Math.min(index * 0.03, 0.24), ease: EASE_APERTURE }}
                >
                  <TemplateCard template={item} priority={index < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </main>
  );
}
