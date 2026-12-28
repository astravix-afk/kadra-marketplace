"use client";

import React from "react";
import dynamic from "next/dynamic";

const DemoMap: Record<string, React.ComponentType> = {
  "kuro-arch": dynamic(() => import("./kuro-arch/KuroArchDemo"), { ssr: true }),
  "sable-photo": dynamic(() => import("./sable-photo/SablePhotoDemo"), { ssr: true }),
  "verge-notes": dynamic(() => import("./verge-notes/VergeNotesDemo"), { ssr: true }),
  "aether-pulse": dynamic(() => import("./aether-pulse/AetherPulseDemo"), { ssr: true }),
  "maison-solene": dynamic(() => import("./maison-solene/MaisonSoleneDemo"), { ssr: true }),
  "vortex-gt": dynamic(() => import("./vortex-gt/VortexGtDemo"), { ssr: true }),
};

export function LiveDemoRenderer({ slug }: { slug: string }) {
  const Component = DemoMap[slug];
  if (!Component) {
    return null;
  }
  return <Component />;
}

export function hasLiveDemo(slug: string): boolean {
  return slug in DemoMap;
}
