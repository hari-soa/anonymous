import webpush from "web-push";
import { PushKeys } from "../model/subscription";
import { PushRepository } from "../repositories/pushRepository";
import { parseSubscription } from "../utils/subscriptionValidation";

const SUBJECT = "https://ghosary.vercel.app";
const MESSAGE = JSON.stringify({ body: "Someone just wrote a new page." });
const GONE_STATUSES = [404, 410];

export const createPushService = (
  repository: PushRepository,
  keys: PushKeys,
  send: typeof webpush.sendNotification = webpush.sendNotification,
) => ({
  publicKey: keys.publicKey,

  subscribe: async (body: unknown) => repository.save(parseSubscription(body)),

  notifyAll: async () => {
    const subscriptions = await repository.findAll();
    const options = { vapidDetails: { subject: SUBJECT, ...keys }, timeout: 10000 };

    await Promise.all(
      subscriptions.map(async (subscription) => {
        try {
          await send(subscription, MESSAGE, options);
        } catch (error) {
          const { statusCode } = error as { statusCode?: number };

          if (statusCode && GONE_STATUSES.includes(statusCode)) {
            await repository.remove(subscription.endpoint);
          }
        }
      }),
    );
  },
});

export type PushService = ReturnType<typeof createPushService>;
