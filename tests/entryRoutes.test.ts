import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { Entry } from "../src/model/entry";
import { EntryRepository } from "../src/repositories/entryRepository";

const createMemoryRepository = (): EntryRepository => {
  const entries: Entry[] = [];

  return {
    findNewest: async () => [...entries].reverse(),
    create: async (newEntry) => {
      const entry = { ...newEntry, id: entries.length + 1, createdAt: new Date() };
      entries.push(entry);
      return entry;
    },
  };
};

describe("entries endpoints", () => {
  it("publishes then lists an entry", async () => {
    const app = createApp(createMemoryRepository());

    await request(app).post("/entries").send({ title: "Today", content: "Calm" }).expect(201);
    const response = await request(app).get("/entries").expect(200);

    expect(response.body.entries[0].title).toBe("Today");
  });

  it("refuses an empty entry", async () => {
    await request(createApp(createMemoryRepository())).post("/entries").send({}).expect(400);
  });

  it("refuses an entry that is too large", async () => {
    const content = "a".repeat(1_100_000);

    await request(createApp(createMemoryRepository()))
      .post("/entries")
      .send({ title: "Big", content })
      .expect(413);
  });

  it("offers no way to delete a published entry", async () => {
    await request(createApp(createMemoryRepository())).delete("/entries/1").expect(404);
  });
});
