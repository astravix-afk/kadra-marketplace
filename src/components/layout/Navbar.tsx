"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/lib/store";
import { EASE_APERTURE } from "@/lib/motion";
import styles from "./Navbar.module.css";

interface NavbarProps {
  tone?: "light" | "dark";
}

const NAV_ITEMS = [
  { href: "/marketplace", label: "Marketplace", index: "01" },
  { href: "/marketplace?tier=free", label: "Free Collection", index: "02" },
  { href: "/pro", label: "Pro Vault", index: "03", isPro: true },
  { href: "/#motion-lab", label: "Motion Lab", index: "04" },
  { href: "/dashboard", label: "Library", index: "05" },
];

export function Navbar({ tone = "light" }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedSlugs, profile, hydrated } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const effectiveTone = menuOpen ? "dark" : tone;
  const headerClass = [
    styles.header,
    effectiveTone === "dark" ? styles.headerDark : styles.headerLight,
    scrolled && !menuOpen
      ? effectiveTone === "dark"
        ? styles.headerDarkScrolled
        : styles.headerLightScrolled
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className={`container-wide ${styles.inner}`}>
          <Link href="/" className={styles.logoLink} aria-label={`${BRAND_CONFIG.name} home`}>
            <BrandMark tone={effectiveTone} />
          </Link>

          <nav aria-label="Primary navigation" className={styles.navLinks}>
            <Link
              href="/marketplace"
              className={`${styles.navLink} ${pathname === "/marketplace" ? styles.navLinkActive : ""}`}
            >
              Gallery
            </Link>
            <Link href="/marketplace?tier=free" className={styles.navLink}>
              Free Editions
            </Link>
            <Link
              href="/pro"
              className={`${styles.navLink} ${styles.proLink} ${pathname === "/pro" ? styles.navLinkActive : ""}`}
            >
              <span className={styles.proDot} aria-hidden="true" />
              Pro Vault
            </Link>
            <Link href="/#motion-lab" className={styles.navLink}>
              Motion Lab
            </Link>
            <Link
              href="/admin"
              className={`${styles.navLink} ${pathname === "/admin" ? styles.navLinkActive : ""}`}
            >
              Curator
            </Link>
          </nav>

          <div className={styles.actions}>
            <Link
              href="/dashboard"
              className={styles.iconBtn}
              aria-label={`Saved templates and library (${hydrated ? savedSlugs.length : 0} saved)`}
            >
              <Bookmark size={14} strokeWidth={1.6} />
              <span className={styles.iconBtnLabel}>Saved</span>
              <span>{hydrated ? String(savedSlugs.length).padStart(2, "0") : "00"}</span>
            </Link>

            <Link href={profile ? "/dashboard" : "/auth"} className={styles.ctaBtn}>
              {profile ? "Account" : "Sign In"}
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </Link>

            <button
              type="button"
              className={styles.menuToggle}
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nav-drawer"
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE_APERTURE }}
          >
            <div>
              <div className={styles.drawerHeader}>
                <Link href="/" onClick={() => setMenuOpen(false)} aria-label={`${BRAND_CONFIG.name} home`}>
                  <BrandMark tone="dark" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className={styles.drawerCloseBtn}
                  aria-label="Close navigation menu"
                >
                  <X size={18} />
                </button>
              </div>
              <nav aria-label="Full menu" className={styles.drawerLinks}>
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.5, ease: EASE_APERTURE }}
                >
                  <Link href={item.href} className={styles.drawerItem} onClick={() => setMenuOpen(false)}>
                    <span>
                      {item.label}
                      {item.isPro && (
                        <span
                          style={{
                            marginLeft: "0.75rem",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.68rem",
                            letterSpacing: "0.14em",
                            color: "var(--accent-brass)",
                            verticalAlign: "middle",
                          }}
                        >
                          EXCLUSIVE
                        </span>
                      )}
                    </span>
                    <span className="mono-index" style={{ color: "var(--ink-smoke)" }}>
                      {item.index}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5, ease: EASE_APERTURE }}
              >
                <Link href="/auth" className={styles.drawerItem} onClick={() => setMenuOpen(false)}>
                  <span>{profile ? "Account Workspace" : "Sign In / Register"}</span>
                  <span className="mono-index" style={{ color: "var(--ink-smoke)" }}>
                    06
                  </span>
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.39, duration: 0.5, ease: EASE_APERTURE }}
              >
                <Link href="/admin" className={styles.drawerItem} onClick={() => setMenuOpen(false)}>
                  <span>Curator Studio</span>
                  <span className="mono-index" style={{ color: "var(--ink-smoke)" }}>
                    07
                  </span>
                </Link>
              </motion.div>
            </nav>
            </div>

            <div className={styles.drawerMeta}>
              <span>{BRAND_CONFIG.edition}</span>
              <span>{BRAND_CONFIG.city}</span>
              <span>{BRAND_CONFIG.contactEmail}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
