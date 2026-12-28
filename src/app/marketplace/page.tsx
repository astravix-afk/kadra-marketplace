import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MarketplaceExplorer } from "@/components/marketplace/MarketplaceExplorer";

export const metadata: Metadata = {
  title: "Marketplace Archive — 24 Animated Templates",
  description:
    "Explore 24 curated Free and Pro website templates across 15 industries including live interactive demonstrations.",
};

export default function MarketplacePage() {
  return (
    <>
      <Navbar tone="light" />
      <Suspense fallback={<div style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)" }} />}>
        <MarketplaceExplorer />
      </Suspense>
      <Footer />
    </>
  );
}
