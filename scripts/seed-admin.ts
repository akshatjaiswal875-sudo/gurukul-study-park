import { eq } from "drizzle-orm";
import { getDb, getPool } from "../lib/db";
import { adminUsers } from "../lib/db/schema";
import { ensureDefaultSeedData } from "../lib/db/seed-defaults";
import { hashPassword } from "../lib/auth/password";

async function main() {
  const name = process.env.ADMIN_SEED_NAME?.trim() || "Hostel Administrator";
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!process.env.DATABASE_URL) {
    console.error("ERROR: DATABASE_URL is required to seed the administrator.");
    process.exit(1);
  }

  if (!email || !password) {
    console.error(
      "ERROR: ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD environment variables are required."
    );
    process.exit(1);
  }

  const db = getDb();
  const passwordHash = await hashPassword(password);

  const [existing] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  if (existing) {
    await db
      .update(adminUsers)
      .set({
        name,
        passwordHash,
        updatedAt: new Date(),
      })
      .where(eq(adminUsers.id, existing.id));
    console.log(`Updated existing administrator account: ${email}`);
  } else {
    await db.insert(adminUsers).values({
      name,
      email,
      passwordHash,
      role: "admin",
    });
    console.log(`Created initial administrator account: ${email}`);
  }

  await ensureDefaultSeedData();
  console.log("Ensured default time slots, website content, and gallery items.");

  await getPool().end();
}

main().catch((err) => {
  console.error("Failed to seed admin:", err);
  process.exit(1);
});
