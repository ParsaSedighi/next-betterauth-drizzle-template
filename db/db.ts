import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Declare global type
 */
declare global {
  var pgPool: Pool | undefined;
}

const pool =
  global.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  global.pgPool = pool;
}
export const db = drizzle({ client: pool });
