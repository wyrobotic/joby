import { Pool } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

// Neon serverless pool (pg-compatible). Queries go through src/services/.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
