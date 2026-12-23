import { Pool } from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { applySchema, createPool } from "../src/config/database";
import { readEnvironment } from "../src/config/environment";
import { createEntryRepository, PAGE_SIZE } from "../src/entries/entryRepository";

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
    expect(Number.isNaN(Date.parse(entry.createdAt))).toBe(false);
  });

  it("lists the newest entries first and paginates", async () => {
    const repository = createEntryRepository(pool);

    for (let index = 1; index <= PAGE_SIZE + 1; index += 1) {
      await repository.create({ title: `Entry ${index}`, content: "Hello" });
    }

    const firstList = await repository.list(null);
    const secondList = await repository.list(firstList.nextCursor);

    expect(firstList.entries[0].title).toBe(`Entry ${PAGE_SIZE + 1}`);
    expect(firstList.entries).toHaveLength(PAGE_SIZE);
    expect(secondList.entries.map((entry) => entry.title)).toEqual(["Entry 1"]);
    expect(secondList.nextCursor).toBeNull();
  });
});
