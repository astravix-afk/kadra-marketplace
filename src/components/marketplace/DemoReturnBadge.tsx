"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

/**
 * Only renders when the demo is opened standalone in a full tab.
 * Hidden inside /preview/[slug] iframes where the parent chrome already has a Return button.
 */
export function DemoReturnBadge({ slug }: { slug: string }) {
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    try {
      setStandalone(window.self === window.top);
    } catch {
      setStandalone(false);
    }
  }, []);

  if (!standalone) return null;

  return (
    <Link
      href={`/templates/${slug}`}
      style={{
        position: "fixed",
        bottom: "1rem",
        right: "1rem",
        zIndex: 80,
        padding: "0.45rem 0.78rem",
        backgroundColor: "rgba(12,12,11,0.88)",
        color: "#f2eee6",
        border: "1px solid rgba(242,238,230,0.25)",
        backdropFilter: "blur(8px)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.62rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        borderRadius: 2,
      }}
    >
      KADRA · Dossier ↗
    </Link>
  );
}
