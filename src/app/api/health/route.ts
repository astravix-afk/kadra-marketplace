import { NextResponse } from "next/server";
import { BRAND_CONFIG } from "@/config/brand";
import { getPublicIntegrationStatuses } from "@/config/integrations";
import { LIVE_DEMO_TEMPLATES, TEMPLATES } from "@/data/templates";

export async function GET() {
  return NextResponse.json({
    ok: true,
    brand: BRAND_CONFIG.name,
    mode: "local-preview",
    catalog: {
      total: TEMPLATES.length,
      liveDemos: LIVE_DEMO_TEMPLATES.length,
    },
    integrations: getPublicIntegrationStatuses(),
  });
}
