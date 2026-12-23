import { describe, expect, it } from "vitest";
import { createEntryService, PAGE_SIZE } from "../src/services/entryService";

const createEntries = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: count - index,
    title: "Title",
    content: "Content",
    createdAt: new Date("2026-12-23T06:00:00Z"),
  }));

const createService = (count: number) =>
  createEntryService({
    findNewest: async (_before, limit) => createEntries(count).slice(0, limit),
    create: async (entry) => ({ ...entry, id: 1, createdAt: new Date() }),
  });

describe("entry service", () => {
  it("gives a cursor when older entries remain", async () => {
    const list = await createService(PAGE_SIZE + 1).listEntries(undefined);

    expect(list.entries).toHaveLength(PAGE_SIZE);
    expect(list.nextCursor).toBe(2);
    expect(list.entries[0].createdAt).toBe("2026-12-23T06:00:00.000Z");
  });

  it("gives no cursor on the last entries", async () => {
    const list = await createService(PAGE_SIZE).listEntries(undefined);

    expect(list.nextCursor).toBeNull();
  });
});
