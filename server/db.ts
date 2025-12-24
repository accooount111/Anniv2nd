import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// We are using JSON storage for this project as requested, 
// but we keep the db connection just in case we need it later 
// or for any auth integrations that might need it.
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/postgres" 
});
export const db = drizzle(pool, { schema });
