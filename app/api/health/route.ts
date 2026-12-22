import { NextResponse } from "next/server";
import { checkDatabaseHealth, isDatabaseConfigured } from "@/lib/db";
import { getConfiguredWhatsAppNumber } from "@/lib/whatsapp";

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  const dbHealthy = dbConfigured ? await checkDatabaseHealth() : false;
  const whatsappConfigured = getConfiguredWhatsAppNumber() !== null;

  return NextResponse.json(
    {
      ok: dbHealthy,
      databaseConfigured: dbConfigured,
      databaseConnected: dbHealthy,
      whatsappConfigured,
    },
    { status: dbHealthy ? 200 : 503 }
  );
}
