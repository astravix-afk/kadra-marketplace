"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Minus, Play, Plus } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { CATEGORIES } from "@/data/categories";
import { FAQS } from "@/data/faqs";
import { FREE_TEMPLATES, LIVE_DEMO_TEMPLATES, PRO_TEMPLATES, TEMPLATES, getTemplateBySlug } from "@/data/templates";
import { EASE_APERTURE, prefersReducedMotion } from "@/lib/motion";
import { HeroCanvas } from "@/components/motion/HeroCanvas";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { MotionLab } from "@/components/motion/MotionLab";
import { TemplateCard } from "@/components/marketplace/TemplateCard";
import { TemplateArtwork } from "@/components/marketplace/TemplateArtwork";
import styles from "./HomeExhibition.module.css";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_WORDS = [
  "24 Curated Editions",
  "6 Live Playable Demos",
  "15 Disciplines",
  "Three.js & GLSL",
  "GSAP ScrollTrigger",
  "Reduced-Motion Ready",
  "Architectural Daylight",
  "Obsidian Pro Vault",
];

const BENEFITS = [
  {
    index: "01",
    title: "Curated, never templated",
    desc: "Each edition carries its own typographic voice, color register, and motion language—built to feel like a commissioned digital campaign.",
  },
  {
    index: "02",
    title: "Transparent live sandboxes",
    desc: "Interact with six complete websites across desktop, tablet, and mobile viewports before acquiring. Preview-only listings are clearly labeled.",
  },
  {
    index: "03",
    title: "Hardware-aware choreography",
    desc: "WebGL shaders and Three.js sculptures degrade gracefully on constrained screens and respect both OS and in-app reduced-motion controls.",
  },
  {
    index: "04",
    title: "Production-ready architecture",
    desc: "Configurable brand tokens, centralized template registry, clean Next.js App Router structure, and entitlement-gated download contracts.",
  },
];

export function HomeExhibition() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const filmTrackRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [activeProSlug, setActiveProSlug] = useState<string>("aether-pulse");
  const [activeCatSlug, setActiveCatSlug] = useState<string>("luxury-brands");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const proLiveDemos = PRO_TEMPLATES.filter((t) => t.status === "live-demo");
  const freeLiveDemos = FREE_TEMPLATES.filter((t) => t.status === "live-demo");
  const activePro = proLiveDemos.find((t) => t.slug === activeProSlug) ?? proLiveDemos[0];
  const activeCat = CATEGORIES.find((c) => c.slug === activeCatSlug) ?? CATEGORIES[0];
  const activeCatTemplate = TEMPLATES.find((t) => t.category === activeCat.slug) ?? TEMPLATES[0];

  const featuredPrimary = getTemplateBySlug("vortex-gt")!;
  const featuredTall = getTemplateBySlug("maison-solene")!;
  const featuredWide = getTemplateBySlug("horology-01")!;

  const filmstripTemplates = [
    getTemplateBySlug("aether-pulse")!,
    getTemplateBySlug("maison-solene")!,
    getTemplateBySlug("kuro-arch")!,
    getTemplateBySlug("horology-01")!,
    getTemplateBySlug("omakase-kyo")!,
    getTemplateBySlug("maison-scent")!,
    getTemplateBySlug("veloce-agency")!,
    getTemplateBySlug("vinyl-press")!,
  ].filter(Boolean);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Hero depth separation on scroll (no scroll hijacking)
      gsap.to("[data-hero-wordmark]", {
        yPercent: -20,
        scale: 0.94,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-artifact='center']", {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-artifact='left']", {
        y: -140,
        rotate: -4,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-artifact='right']", {
        y: 65,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Horizontal exhibition filmstrip driven naturally by vertical scroll
      const track = filmTrackRef.current;
      if (track) {
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 64),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-filmstrip-section]",
            start: "top 82%",
            end: "bottom 18%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleHeroPointer = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  return (
    <div ref={rootRef}>
      {/* 1. SIGNATURE CINEMATIC HERO */}
      <section
        data-hero-section
        className={styles.hero}
        onMouseMove={handleHeroPointer}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        aria-label="Exhibition opening"
      >
        <HeroCanvas mode="daylight" />

        <div className={`container-wide ${styles.heroContent}`}>
          <div className={styles.heroTopMeta}>
            <span>{BRAND_CONFIG.edition}</span>
            <span>{BRAND_CONFIG.descriptor}</span>
            <span>{TEMPLATES.length} Editions · {LIVE_DEMO_TEMPLATES.length} Live Demos</span>
          </div>

          <div className={styles.heroStage}>
            <div
              data-hero-wordmark
              className={styles.giantTitleBack}
              aria-hidden="true"
              style={{
                transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
                transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              {BRAND_CONFIG.wordmark}
            </div>

            {/* Floating Artifact Left — Haute Couture */}
            <Link
              href="/preview/maison-solene"
              data-hero-artifact="left"
              className={`${styles.artifact} ${styles.artifactLeft}`}
              style={{
                transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 18}px, 0) rotate(-3deg)`,
              }}
              aria-label="Launch Maison Solène live preview"
            >
              <img src="/images/demo-maison-solene.jpg" alt="Maison Solène couture lookbook" className={styles.artifactImg} />
              <div className={styles.artifactCaption}>
                <span>Solène</span>
                <span>PRO</span>
              </div>
            </Link>

            {/* Floating Artifact Center — Flagship Spatial Audio */}
            <Link
              href="/preview/aether-pulse"
              data-hero-artifact="center"
              className={`${styles.artifact} ${styles.artifactCenter}`}
              style={{
                transform: `translate(calc(-50% + ${pointer.x * 14}px), calc(-44% + ${pointer.y * 12}px))`,
              }}
              aria-label="Launch AETHER ONE live preview"
            >
              <img src="/images/demo-aether-pulse.jpg" alt="AETHER ONE flagship headphones" className={styles.artifactImg} />
              <div className={styles.artifactCaption}>
                <span>04 / AETHER ONE</span>
                <span>Live 3D →</span>
              </div>
            </Link>

            {/* Floating Artifact Right — Architecture */}
            <Link
              href="/preview/kuro-arch"
              data-hero-artifact="right"
              className={`${styles.artifact} ${styles.artifactRight}`}
              style={{
                transform: `translate3d(${pointer.x * -24}px, ${pointer.y * 15}px, 0) rotate(2deg)`,
              }}
              aria-label="Launch Kuroda Atelier live preview"
            >
              <img src="/images/demo-kuro-arch.jpg" alt="Kuroda Atelier architectural courtyard" className={styles.artifactImg} />
              <div className={styles.artifactCaption}>
                <span>Kuroda</span>
                <span>FREE</span>
              </div>
            </Link>
          </div>

          <div className={styles.heroBottom}>
            <h1 className={styles.heroHeading}>
              Animated websites curated like{" "}
              <span className="serif-accent">gallery editions.</span>
            </h1>

            <p className={styles.heroLead}>
              A commercial marketplace for teams and creators who refuse predictable layouts. Experience six live interactive websites today—spanning free architectural monographs to WebGL Pro product launches.
            </p>

            <div className={styles.heroActions}>
              <MagneticButton>
                <Link href="/marketplace" className="btn-primary">
                  Explore Marketplace
                  <ArrowUpRight size={15} />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link href="/pro" className="btn-outline">
                  Enter Pro Vault
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className={styles.marqueeBand} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={idx} className={styles.marqueeItem}>
              <span>{word}</span>
              <span style={{ color: "var(--accent-brass)" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. FEATURED EXHIBITION — ASYMMETRIC SPREAD */}
      <section className={styles.featuredSection} aria-labelledby="featured-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">
                <span style={{ color: "var(--accent-vermilion)" }}>01</span> Featured Exhibition
              </span>
              <MaskedReveal>
                <h2 id="featured-heading" className={styles.sectionHeading}>
                  Selected works of <span className="serif-accent">extraordinary craft.</span>
                </h2>
              </MaskedReveal>
            </div>
            <Link href="/marketplace" className="btn-outline">
              View All 24 Editions
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.editorialSpread}>
            <div className={styles.spreadStack}>
              <TemplateCard template={featuredPrimary} priority />
              <TemplateCard template={featuredWide} />
            </div>
            <TemplateCard template={featuredTall} aspect="portrait" priority />
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE FREE COLLECTION HALL */}
      <section className={styles.freeSection} aria-labelledby="free-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">
                <span style={{ color: "var(--status-live)" }}>02</span> Free Collection · Open Access
              </span>
              <MaskedReveal>
                <h2 id="free-heading" className={styles.sectionHeading}>
                  Generous foundations, <span className="serif-accent">zero compromise.</span>
                </h2>
              </MaskedReveal>
            </div>
            <Link href="/marketplace?tier=free" className="btn-outline">
              All {FREE_TEMPLATES.length} Free Editions
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.threeGrid}>
            {freeLiveDemos.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} tone="light" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXCLUSIVE PRO EXHIBITION VAULT (SEAMLESS TRANSITION TO OBSIDIAN) */}
      <section className={styles.proVault} aria-labelledby="pro-heading">
        <HeroCanvas mode="vault" />
        <div className={`container ${styles.proVaultInner}`}>
          <div className={styles.proTopLine}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
                03 · Private Digital Exhibition
              </span>
              <MaskedReveal>
                <h2 id="pro-heading" className={styles.proHeading}>
                  The <span className="serif-accent">Pro</span> Vault
                </h2>
              </MaskedReveal>
            </div>

            <div style={{ maxWidth: 420 }}>
              <p style={{ color: "var(--ink-ash)", fontSize: "var(--text-sm)", lineHeight: 1.6, marginBottom: "1.1rem" }}>
                Interactive Three.js product stages, couture lookbook choreography, and live automotive configurators. Publicly previewable—protected server-side when downloading source packages.
              </p>
              <Link href="/pro" className="btn-vault-primary">
                Enter Full Pro Exhibition
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className={styles.proSpotlight}>
            <div className={styles.proList} role="tablist" aria-label="Featured Pro Live Demos">
              {proLiveDemos.map((tpl) => {
                const isActive = tpl.slug === activePro.slug;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProSlug(tpl.slug)}
                    className={`${styles.proListBtn} ${isActive ? styles.proListBtnActive : ""}`}
                  >
                    <div className={styles.proListTop}>
                      <span className={styles.proListTitle}>
                        <span className="mono-index" style={{ color: "var(--ink-smoke)", marginRight: "0.65rem" }}>
                          {tpl.indexNumber}
                        </span>
                        {tpl.name}
                      </span>
                      <span className={styles.proListPrice}>${tpl.price}</span>
                    </div>
                    <p className={styles.proListDesc}>{tpl.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className={styles.proStageFrame}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePro.slug}
                  className={styles.proStageMedia}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_APERTURE }}
                >
                  <TemplateArtwork template={activePro} />
                </motion.div>
              </AnimatePresence>

              <div className={styles.proStageOverlay}>
                <div>
                  <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
                    Live Interactive Pro Sandbox
                  </span>
                  <h3 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", fontWeight: 450, letterSpacing: "-0.035em", marginTop: "0.3rem" }}>
                    {activePro.name}
                  </h3>
                  <div className={styles.proSpecTags}>
                    {activePro.techStack.map((tech) => (
                      <span key={tech} className={styles.proSpecTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                  <Link href={`/preview/${activePro.slug}`} className="btn-vault-primary">
                    <Play size={13} fill="currentColor" />
                    Launch Live Demo
                  </Link>
                  <Link href={`/templates/${activePro.slug}`} className="btn-vault-outline">
                    Dossier
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SCROLL-CONTROLLED FILMSTRIP GALLERY */}
      <section data-filmstrip-section className={styles.filmstripSection} aria-labelledby="filmstrip-heading">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--ink-ash)" }}>
            04 · Visual Ribbon
          </span>
          <h2 id="filmstrip-heading" className={styles.sectionHeading} style={{ color: "var(--ink-bone)" }}>
            Eight distinct worlds in <span className="serif-accent">continuous motion.</span>
          </h2>
        </div>

        <div ref={filmTrackRef} className={styles.filmstripTrack}>
          {filmstripTemplates.map((tpl) => (
            <Link key={tpl.id} href={`/templates/${tpl.slug}`} className={styles.filmCard}>
              <div className={styles.filmFrame}>
                <TemplateArtwork template={tpl} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: "1.05rem", fontWeight: 500, letterSpacing: "-0.02em" }}>
                  <span className="mono-index" style={{ color: "var(--ink-smoke)", marginRight: "0.5rem" }}>
                    {tpl.indexNumber}
                  </span>
                  {tpl.name}
                </span>
                <span className="mono-index" style={{ color: tpl.tier === "pro" ? "var(--accent-brass)" : "var(--ink-ash)" }}>
                  {tpl.tier === "pro" ? `$${tpl.price}` : "FREE"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. CATEGORY DISCOVERY (ALL 15 DISCIPLINES) */}
      <section className={styles.categorySection} aria-labelledby="category-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">
                <span style={{ color: "var(--accent-vermilion)" }}>05</span> 15 Curated Disciplines
              </span>
              <h2 id="category-heading" className={styles.sectionHeading}>
                Browse by <span className="serif-accent">industry &amp; mood.</span>
              </h2>
            </div>
          </div>

          <div className={styles.categoryLayout}>
            <div className={styles.catList}>
              {CATEGORIES.map((cat, idx) => {
                const count = TEMPLATES.filter((t) => t.category === cat.slug).length;
                const isActive = cat.slug === activeCat.slug;
                return (
                  <Link
                    key={cat.slug}
                    href={`/marketplace?category=${cat.slug}`}
                    className={`${styles.catRow} ${isActive ? styles.catRowActive : ""}`}
                    onMouseEnter={() => setActiveCatSlug(cat.slug)}
                    onFocus={() => setActiveCatSlug(cat.slug)}
                  >
                    <span className="mono-index" style={{ color: "var(--ink-muted)" }}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.catRowTitle}>{cat.label}</span>
                    <span className="mono-index" style={{ color: "var(--ink-muted)" }}>
                      {count} {count === 1 ? "ED" : "EDS"} ↗
                    </span>
                  </Link>
                );
              })}
            </div>

            <aside className={styles.catStickyPreview} aria-live="polite">
              <div className={styles.catPreviewFrame}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCat.slug}
                    style={{ position: "absolute", inset: 0 }}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_APERTURE }}
                  >
                    {activeCat.previewImage ? (
                      <img
                        src={activeCat.previewImage}
                        alt={activeCat.label}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <TemplateArtwork template={activeCatTemplate} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div>
                <span className="mono-index" style={{ color: "var(--accent-vermilion)" }}>
                  {activeCat.label}
                </span>
                <p style={{ marginTop: "0.4rem", fontSize: "var(--text-sm)", color: "var(--ink-stone)", lineHeight: 1.55 }}>
                  {activeCat.description}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE MOTION LAB */}
      <MotionLab />

      {/* 8. PLATFORM BENEFITS */}
      <section className={styles.benefitsSection} aria-labelledby="benefits-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">
                <span style={{ color: "var(--accent-vermilion)" }}>07</span> Foundry Standards
              </span>
              <h2 id="benefits-heading" className={styles.sectionHeading}>
                Built like flagship <span className="serif-accent">production software.</span>
              </h2>
            </div>
          </div>

          <div className={styles.benefitsGrid}>
            {BENEFITS.map((b) => (
              <article key={b.index} className={styles.benefitCell}>
                <span className="mono-index" style={{ color: "var(--accent-vermilion)" }}>
                  {b.index}
                </span>
                <div>
                  <h3 className={styles.benefitTitle}>{b.title}</h3>
                  <p className={styles.benefitDesc}>{b.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EDITORIAL FAQ */}
      <section id="faq" className={styles.faqSection} aria-labelledby="faq-heading">
        <div className="container">
          <div className={styles.faqLayout}>
            <div>
              <span className="eyebrow">
                <span style={{ color: "var(--accent-vermilion)" }}>08</span> Questions
              </span>
              <h2 id="faq-heading" className={styles.sectionHeading}>
                Clear answers on <span className="serif-accent">craft &amp; access.</span>
              </h2>
            </div>

            <div className={styles.faqList}>
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className={styles.faqItem}>
                    <button
                      type="button"
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span style={{ flexShrink: 0, color: "var(--accent-vermilion)" }}>
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_APERTURE }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className={styles.faqAnswer}>{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CALL TO ACTION */}
      <section className={styles.ctaSection} aria-labelledby="final-cta-heading">
        <HeroCanvas mode="vault" />
        <div className="container" style={{ position: "relative", zIndex: 4 }}>
          <span className="eyebrow" style={{ color: "var(--accent-brass)" }}>
            Enter The Collection
          </span>
          <h2 id="final-cta-heading" className={styles.ctaHeading}>
            Build sites people <span className="serif-accent">remember.</span>
          </h2>
          <p style={{ color: "var(--ink-ash)", maxWidth: "48ch", marginInline: "auto", lineHeight: 1.6 }}>
            Launch one of six interactive live demos right now, bookmark your shortlist, or inspect the complete marketplace catalog.
          </p>
          <div className={styles.ctaActions}>
            <MagneticButton>
              <Link href="/marketplace" className="btn-vault-primary">
                Explore All 24 Templates
                <ArrowUpRight size={15} />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/preview/aether-pulse" className="btn-vault-outline">
                Launch Flagship 3D Demo
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
