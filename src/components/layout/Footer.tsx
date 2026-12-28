"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { BrandMark } from "./BrandMark";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <BrandMark tone="dark" />
            <p className={styles.tagline}>{BRAND_CONFIG.tagline}</p>
            <p className={styles.coordinates}>
              {BRAND_CONFIG.city} · {BRAND_CONFIG.coordinates}
            </p>
          </div>

          <div>
            <h2 className={styles.colTitle}>Exhibition</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/marketplace" className={styles.footerLink}>
                  All 24 Templates
                </Link>
              </li>
              <li>
                <Link href="/marketplace?tier=free" className={styles.footerLink}>
                  Free Collection
                </Link>
              </li>
              <li>
                <Link href="/pro" className={styles.footerLink}>
                  Pro Exhibition Vault
                </Link>
              </li>
              <li>
                <Link href="/#motion-lab" className={styles.footerLink}>
                  Motion Lab
                </Link>
              </li>
              <li>
                <Link href="/#faq" className={styles.footerLink}>
                  Licensing &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Live Demos</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/preview/aether-pulse" className={styles.footerLink}>
                  AETHER ONE <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/preview/maison-solene" className={styles.footerLink}>
                  Maison Solène <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/preview/vortex-gt" className={styles.footerLink}>
                  Valken GT-R <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/preview/kuro-arch" className={styles.footerLink}>
                  Kuroda Atelier <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/preview/sable-photo" className={styles.footerLink}>
                  Sable &amp; Light <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/preview/verge-notes" className={styles.footerLink}>
                  Julian Mercer <ArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Platform</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/dashboard" className={styles.footerLink}>
                  Library &amp; Saved
                </Link>
              </li>
              <li>
                <Link href="/auth" className={styles.footerLink}>
                  Sign In / Register
                </Link>
              </li>
              <li>
                <Link href="/checkout?template=aether-pulse" className={styles.footerLink}>
                  Checkout Preview
                </Link>
              </li>
              <li>
                <Link href="/admin" className={styles.footerLink}>
                  Curator Admin
                </Link>
              </li>
              <li>
                <a href={`mailto:${BRAND_CONFIG.contactEmail}`} className={styles.footerLink}>
                  {BRAND_CONFIG.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.wordmarkWrap} aria-hidden="true">
        <span className={styles.giantWordmark}>{BRAND_CONFIG.wordmark}</span>
      </div>

      <div className="container">
        <div className={styles.bottomBar}>
          <span>
            © {BRAND_CONFIG.foundedYear} {BRAND_CONFIG.legalEntity}
          </span>
          <p className={styles.notice}>
            Local preview environment: auth, payments, saved library, and curator drafts run in browser storage.
            Connect Stripe, Auth, Postgres, and private object storage via <code>.env.example</code> for production.
          </p>
          <span>{BRAND_CONFIG.edition}</span>
        </div>
      </div>
    </footer>
  );
}
