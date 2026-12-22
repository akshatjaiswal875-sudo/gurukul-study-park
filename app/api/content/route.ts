import { NextResponse } from "next/server";
import { DEFAULT_WEBSITE_CONTENT } from "@/lib/constants/hostel";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { websiteContent } from "@/lib/db/schema";
import { ensureDefaultSeedData } from "@/lib/db/seed-defaults";

export async function GET() {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({ sections: DEFAULT_WEBSITE_CONTENT });
    }

    await ensureDefaultSeedData();
    const sections = await getDb().select().from(websiteContent);
    return NextResponse.json({ sections });
  } catch (error) {
    console.error("[GET /api/content] Error:", error);
    return NextResponse.json(
      { error: "Unable to load website content." },
      { status: 500 }
    );
  }
}
