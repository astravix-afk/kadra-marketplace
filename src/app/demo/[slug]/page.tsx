import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTemplateBySlug, LIVE_DEMO_TEMPLATES } from "@/data/templates";
import { LiveDemoRenderer } from "@/demos/DemoRegistry";
import { DemoReturnBadge } from "@/components/marketplace/DemoReturnBadge";

export async function generateStaticParams() {
  return LIVE_DEMO_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return { title: "Demo Not Found" };
  return {
    title: `${template.name} — Live Demo`,
    description: template.subtitle,
  };
}

export default async function StandaloneDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template || template.status !== "live-demo") {
    notFound();
  }

  return (
    <div style={{ position: "relative" }}>
      <LiveDemoRenderer slug={template.slug} />
      <DemoReturnBadge slug={template.slug} />
    </div>
  );
}
