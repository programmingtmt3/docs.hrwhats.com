import { NextResponse } from "next/server";
import { getCategories } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ ok: true, categories: categories.length });
  } catch (error) {
    console.error("Support docs health check failed:", error);
    return NextResponse.json({ ok: false, error: "SUPPORT_DOCS_UNAVAILABLE" }, { status: 503 });
  }
}
