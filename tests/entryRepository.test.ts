import { Pool } from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { applySchema, createPool } from "../src/db/database";
import { readEnvironment } from "../src/config/environment";
import { createEntryRepository } from "../src/repositories/entryRepository";

describe.skipIf(!process.env.DB_HOST)("entry repository", () => {
  let pool: Pool;

  beforeAll(async () => {
    pool = createPool(readEnvironment(process.env).database);
    await applySchema(pool);
  });

  beforeEach(async () => {
    await pool.query("TRUNCATE entries RESTART IDENTITY");
  });

  afterAll(async () => {
    await pool.end();
  });

  it("saves an entry in any language with its date", async () => {
    const repository = createEntryRepository(pool);

    const entry = await repository.create({ title: "Taona 2026", content: "Salama 🌸\n日記" });

    expect(entry.content).toBe("Salama 🌸\n日記");
    expect(entry.createdAt).toBeInstanceOf(Date);
  });

  it("finds the newest entries first, before a cursor", async () => {
    const repository = createEntryRepository(pool);

    for (const title of ["First", "Second", "Third"]) {
      await repository.create({ title, content: "Hello" });
    }

    const newest = await repository.findNewest(null, 2);
    const older = await repository.findNewest(newest[1].id, 2);

    expect(newest.map((entry) => entry.title)).toEqual(["Third", "Second"]);
    expect(older.map((entry) => entry.title)).toEqual(["First"]);
  });
});
