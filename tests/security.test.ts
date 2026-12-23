import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { PUBLISH_LIMIT } from "../src/middlewares/security";

const repository = {
  findNewest: async () => [],
  create: async (entry: { title: string; content: string }) => ({ ...entry, id: 1, createdAt: new Date() }),
};

describe("security", () => {
  it("sends protective headers", async () => {
    const response = await request(createApp(repository)).get("/health");

    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["content-security-policy"]).toBeTruthy();
  });

  it("slows down someone who publishes too much", async () => {
    const app = createApp(repository);
    const publish = () => request(app).post("/entries").send({ title: "Boo", content: "Again" });

    for (let count = 0; count < PUBLISH_LIMIT; count += 1) await publish().expect(201);

    await publish().expect(429);
  });
});
