"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useStore } from "@/lib/store";

export default function AuthPage() {
  const router = useRouter();
  const { profile, signInLocal, signOutLocal } = useStore();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    signInLocal({
      name: mode === "register" && name.trim() ? name.trim() : email.split("@")[0],
      email: email.trim(),
      provider: "local-email",
    });
    router.push("/dashboard");
  };

  const handleGooglePreview = () => {
    signInLocal({
      name: "Studio Curator (Preview)",
      email: "curator@example.local",
      provider: "local-google-preview",
    });
    router.push("/dashboard");
  };

  return (
    <>
      <Navbar tone="light" />
      <main style={{ minHeight: "100vh", backgroundColor: "var(--surface-alabaster)", paddingTop: "calc(var(--nav-height) + 4rem)", paddingBottom: "6rem" }}>
        <div className="container" style={{ maxWidth: 520 }}>
          <span className="eyebrow" style={{ color: "var(--accent-vermilion)" }}>
            Account Interface · Local Preview
          </span>
          <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 450, letterSpacing: "-0.04em", lineHeight: 0.98, marginTop: "0.75rem", marginBottom: "1rem" }}>
            {mode === "signin" ? "Sign in to" : "Create your"} <span className="serif-accent">library.</span>
          </h1>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              padding: "1rem",
              border: "1px solid rgba(160,92,28,0.32)",
              backgroundColor: "rgba(160,92,28,0.06)",
              marginBottom: "2rem",
              fontSize: "0.82rem",
              lineHeight: 1.5,
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0, color: "var(--status-warning)", marginTop: 2 }} />
            <span>
              <strong>Preview Mode:</strong> Real OAuth and password hashing are intentionally not fabricated. Configure <code>GOOGLE_CLIENT_ID</code> and <code>AUTH_SECRET</code> (Auth.js / Clerk / Supabase) in production.
            </span>
          </div>

          {profile ? (
            <div style={{ border: "1px solid var(--rule-light-strong)", backgroundColor: "var(--surface-paper)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--status-live)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase" }}>
                <Check size={14} /> Local Workspace Active
              </div>
              <p>
                Signed in locally as <strong>{profile.name}</strong> ({profile.email}).
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link href="/dashboard" className="btn-primary">Open Library Dashboard</Link>
                <button type="button" onClick={signOutLocal} className="btn-outline">Clear Local Session</button>
              </div>
            </div>
          ) : (
            <div style={{ border: "1px solid var(--rule-light-strong)", backgroundColor: "var(--surface-paper)", padding: "2rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--rule-light)", paddingBottom: "0.75rem" }}>
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: mode === "signin" ? "var(--ink-obsidian)" : "var(--ink-muted)", fontWeight: mode === "signin" ? 600 : 400 }}
                >
                  Sign In
                </button>
                <span style={{ color: "var(--ink-muted)" }}>/</span>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em", color: mode === "register" ? "var(--ink-obsidian)" : "var(--ink-muted)", fontWeight: mode === "register" ? 600 : 400 }}
                >
                  Register
                </button>
              </div>

              <button
                type="button"
                onClick={handleGooglePreview}
                className="btn-outline"
                style={{ width: "100%", marginBottom: "1.25rem" }}
              >
                Continue with Google (Integration Preview)
              </button>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {mode === "register" && (
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase" }}>
                    Display Name
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Chen"
                      style={{ padding: "0.85rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#ffffff", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
                    />
                  </label>
                )}
                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase" }}>
                  Email
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    style={{ padding: "0.85rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#ffffff", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase" }}>
                  Password (not transmitted in preview)
                  <input
                    type="password"
                    placeholder="••••••••"
                    style={{ padding: "0.85rem", border: "1px solid var(--rule-light-strong)", backgroundColor: "#ffffff", fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
                  />
                </label>
                <button type="submit" className="btn-primary" style={{ marginTop: "0.5rem" }}>
                  {mode === "signin" ? "Enter Local Workspace" : "Create Local Profile"}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
