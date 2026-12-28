import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { PreviewFrame } from "@/components/marketplace/PreviewFrame";

export async function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return { title: "Preview Not Found" };
  return {
    title: `Live Preview — ${template.name}`,
    description: template.subtitle,
  };
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  return <PreviewFrame template={template} />;
}
