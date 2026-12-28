"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { TemplateItem } from "@/data/templates";

export interface LocalOrder {
  id: string;
  templateSlug: string;
  templateName: string;
  tier: "free" | "pro";
  amount: number;
  createdAt: string;
  mode: "local-preview";
  status: "claimed" | "simulated-paid";
}

export interface LocalProfile {
  name: string;
  email: string;
  provider: "local-email" | "local-google-preview";
  signedInAt: string;
}

interface StoreContextValue {
  hydrated: boolean;
  savedSlugs: string[];
  toggleSaved: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  orders: LocalOrder[];
  ownedSlugs: string[];
  recordLocalOrder: (template: TemplateItem) => LocalOrder;
  isOwned: (slug: string) => boolean;
  profile: LocalProfile | null;
  signInLocal: (profile: Omit<LocalProfile, "signedInAt">) => void;
  signOutLocal: () => void;
  reducedMotionOverride: boolean;
  setReducedMotionOverride: (value: boolean) => void;
  draftTemplates: TemplateItem[];
  addDraftTemplate: (item: TemplateItem) => void;
  removeDraftTemplate: (slug: string) => void;
}

const STORAGE_KEY = "kadra_local_workspace_v1";

interface PersistedState {
  savedSlugs: string[];
  orders: LocalOrder[];
  profile: LocalProfile | null;
  reducedMotionOverride: boolean;
  draftTemplates: TemplateItem[];
}

const DEFAULT_STATE: PersistedState = {
  savedSlugs: ["aether-pulse", "kuro-arch"],
  orders: [
    {
      id: "KDR-LOCAL-001",
      templateSlug: "kuro-arch",
      templateName: "Kuroda Atelier",
      tier: "free",
      amount: 0,
      createdAt: "2026-12-20T09:15:00.000Z",
      mode: "local-preview",
      status: "claimed",
    },
  ],
  profile: null,
  reducedMotionOverride: false,
  draftTemplates: [],
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState({
          savedSlugs: Array.isArray(parsed.savedSlugs) ? parsed.savedSlugs : DEFAULT_STATE.savedSlugs,
          orders: Array.isArray(parsed.orders) ? parsed.orders : DEFAULT_STATE.orders,
          profile: parsed.profile ?? null,
          reducedMotionOverride: Boolean(parsed.reducedMotionOverride),
          draftTemplates: Array.isArray(parsed.draftTemplates) ? parsed.draftTemplates : [],
        });
      }
    } catch {
      // Ignore corrupt storage gracefully
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (state.reducedMotionOverride) {
      document.documentElement.setAttribute("data-reduced-motion", "true");
    } else {
      document.documentElement.removeAttribute("data-reduced-motion");
    }
  }, [state.reducedMotionOverride]);

  const toggleSaved = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.savedSlugs.includes(slug);
      return {
        ...prev,
        savedSlugs: exists
          ? prev.savedSlugs.filter((s) => s !== slug)
          : [slug, ...prev.savedSlugs],
      };
    });
  }, []);

  const isSaved = useCallback(
    (slug: string) => state.savedSlugs.includes(slug),
    [state.savedSlugs]
  );

  const recordLocalOrder = useCallback((template: TemplateItem): LocalOrder => {
    const newOrder: LocalOrder = {
      id: `KDR-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      templateSlug: template.slug,
      templateName: template.name,
      tier: template.tier,
      amount: template.price,
      createdAt: new Date().toISOString(),
      mode: "local-preview",
      status: template.tier === "free" ? "claimed" : "simulated-paid",
    };
    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders.filter((o) => o.templateSlug !== template.slug)],
    }));
    return newOrder;
  }, []);

  const ownedSlugs = useMemo(
    () => Array.from(new Set(state.orders.map((o) => o.templateSlug))),
    [state.orders]
  );

  const isOwned = useCallback(
    (slug: string) => ownedSlugs.includes(slug),
    [ownedSlugs]
  );

  const signInLocal = useCallback((profile: Omit<LocalProfile, "signedInAt">) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...profile,
        signedInAt: new Date().toISOString(),
      },
    }));
  }, []);

  const signOutLocal = useCallback(() => {
    setState((prev) => ({ ...prev, profile: null }));
  }, []);

  const setReducedMotionOverride = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, reducedMotionOverride: value }));
  }, []);

  const addDraftTemplate = useCallback((item: TemplateItem) => {
    setState((prev) => ({
      ...prev,
      draftTemplates: [item, ...prev.draftTemplates.filter((d) => d.slug !== item.slug)],
    }));
  }, []);

  const removeDraftTemplate = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      draftTemplates: prev.draftTemplates.filter((d) => d.slug !== slug),
    }));
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      savedSlugs: state.savedSlugs,
      toggleSaved,
      isSaved,
      orders: state.orders,
      ownedSlugs,
      recordLocalOrder,
      isOwned,
      profile: state.profile,
      signInLocal,
      signOutLocal,
      reducedMotionOverride: state.reducedMotionOverride,
      setReducedMotionOverride,
      draftTemplates: state.draftTemplates,
      addDraftTemplate,
      removeDraftTemplate,
    }),
    [
      hydrated,
      state,
      toggleSaved,
      isSaved,
      ownedSlugs,
      recordLocalOrder,
      isOwned,
      signInLocal,
      signOutLocal,
      setReducedMotionOverride,
      addDraftTemplate,
      removeDraftTemplate,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
