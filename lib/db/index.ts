import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

type DatabaseInstance = NodePgDatabase<typeof schema>;

declare global {
  var __gurukulPgPool: Pool | undefined;
  var __gurukulDb: DatabaseInstance | undefined;
}

function resolveSslOption(connectionString: string) {
  const isLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");
  if (isLocal && !connectionString.includes("sslmode=require")) {
    return undefined;
  }
  return { rejectUnauthorized: false };
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim());
}

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Please connect a PostgreSQL database."
    );
  }

  if (!globalThis.__gurukulPgPool) {
    globalThis.__gurukulPgPool = new Pool({
      connectionString,
      max: process.env.NODE_ENV === "production" ? 5 : 10,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
      ssl: resolveSslOption(connectionString),
    });
  }

  return globalThis.__gurukulPgPool;
}

export function getDb(): DatabaseInstance {
  if (!globalThis.__gurukulDb) {
    globalThis.__gurukulDb = drizzle(getPool(), { schema });
  }
  return globalThis.__gurukulDb;
}

export async function checkDatabaseHealth(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    const pool = getPool();
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
