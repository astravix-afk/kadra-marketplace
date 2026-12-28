import { NextResponse } from "next/server";
import { getTemplateBySlug } from "@/data/templates";
import { evaluateDownloadAccess } from "@/lib/entitlements";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const template = getTemplateBySlug(slug);
  const authHeader = request.headers.get("authorization");
  const decision = evaluateDownloadAccess(template, authHeader);

  if (decision.reason === "not-found") {
    return NextResponse.json(decision, { status: 404 });
  }

  if (!decision.allowed) {
    return NextResponse.json(decision, { status: 401 });
  }

  return NextResponse.json(decision, { status: 200 });
}
