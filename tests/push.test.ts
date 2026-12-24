import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app";
import { createPushService } from "../src/services/pushService";

const SUBSCRIPTION = {
  endpoint: "https://fcm.googleapis.com/fcm/send/abc",
  keys: { p256dh: "p256dhKeyValue", auth: "authKeyValue" },
};

const entries = {
  findNewest: async () => [],
  create: async (entry: { title: string; content: string }) => ({ ...entry, id: 1, createdAt: new Date() }),
};

const createFakeRepository = () => ({
  keepKeys: vi.fn(),
  save: vi.fn(async () => {}),
  findAll: vi.fn(async () => [SUBSCRIPTION]),
  remove: vi.fn(async () => {}),
});

const keys = { publicKey: "public", privateKey: "private" };

describe("notifications", () => {
  it("saves a subscription and refuses an unknown address", async () => {
    const repository = createFakeRepository();
    const app = createApp(entries, createPushService(repository, keys, vi.fn()));

    await request(app).post("/push/subscriptions").send(SUBSCRIPTION).expect(204);
    await request(app)
      .post("/push/subscriptions")
      .send({ ...SUBSCRIPTION, endpoint: "https://localhost/secret" })
      .expect(400);

    expect(repository.save).toHaveBeenCalledTimes(1);
  });

  it("announces a published entry", async () => {
    const send = vi.fn(async () => ({ statusCode: 201, body: "", headers: {} }));
    const app = createApp(entries, createPushService(createFakeRepository(), keys, send));

    await request(app).post("/entries").send({ title: "Boo", content: "Hello" }).expect(201);

    await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(1));
  });

  it("forgets a subscription that no longer exists", async () => {
    const repository = createFakeRepository();
    const send = vi.fn(async () => Promise.reject({ statusCode: 410 }));

    await createPushService(repository, keys, send).notifyAll();

    expect(repository.remove).toHaveBeenCalledWith(SUBSCRIPTION.endpoint);
  });
});
