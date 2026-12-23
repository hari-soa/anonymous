import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Pool, PoolConfig } from "pg";

const SCHEMA_PATH = join(process.cwd(), "src", "database", "schema.sql");

export const createPool = (config: PoolConfig) => {
  const pool = new Pool(config);

  pool.on("error", (error) => console.error("Idle database connection lost", error.message));

  return pool;
};

export const applySchema = async (pool: Pool) => {
  const schema = await readFile(SCHEMA_PATH, "utf8");

  await pool.query(schema);
};
