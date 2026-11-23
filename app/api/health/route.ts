import { NextResponse } from "next/server";
import { getCategories } from "@/lib/db";

export const dynamic = "force-dynamic";

// فحص سريع لاتصال قاعدة البيانات بعد النشر. لا يعرض أي بيانات اتصال، فقط رمز الخطأ.
export async function GET() {
  try {
    const cats = await getCategories();
    return NextResponse.json({ ok: true, categories: cats.length });
  } catch (e) {
    console.error("Support Docs API health check failed:", e);
    return NextResponse.json({ ok: false, error: "SUPPORT_API_UNAVAILABLE" }, { status: 502 });
  }
}
