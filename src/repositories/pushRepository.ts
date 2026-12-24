import { Pool } from "pg";
import { PushKeys, Subscription } from "../model/subscription";

export const SUBSCRIPTION_LIMIT = 10000;

type SubscriptionRow = {
  endpoint: string;
  p256dh: string;
  auth: string;
};

export type PushRepository = {
  keepKeys: (candidate: PushKeys) => Promise<PushKeys>;
  save: (subscription: Subscription) => Promise<void>;
  findAll: () => Promise<Subscription[]>;
  remove: (endpoint: string) => Promise<void>;
};

export const createPushRepository = (pool: Pool): PushRepository => ({
  keepKeys: async ({ publicKey, privateKey }) => {
    await pool.query(
      `INSERT INTO push_keys (id, public_key, private_key)
       VALUES (1, $1, $2)
       ON CONFLICT (id) DO NOTHING`,
      [publicKey, privateKey],
    );
    const { rows } = await pool.query<{ public_key: string; private_key: string }>(
      "SELECT public_key, private_key FROM push_keys WHERE id = 1",
    );

    return { publicKey: rows[0].public_key, privateKey: rows[0].private_key };
  },

  save: async ({ endpoint, keys }) => {
    await pool.query(
      `INSERT INTO push_subscriptions (endpoint, p256dh, auth)
       SELECT $1, $2, $3
       WHERE (SELECT count(*) FROM push_subscriptions) < $4
       ON CONFLICT (endpoint) DO UPDATE SET p256dh = $2, auth = $3`,
      [endpoint, keys.p256dh, keys.auth, SUBSCRIPTION_LIMIT],
    );
  },

  findAll: async () => {
    const { rows } = await pool.query<SubscriptionRow>(
      "SELECT endpoint, p256dh, auth FROM push_subscriptions",
    );

    return rows.map(({ endpoint, p256dh, auth }) => ({ endpoint, keys: { p256dh, auth } }));
  },

  remove: async (endpoint) => {
    await pool.query("DELETE FROM push_subscriptions WHERE endpoint = $1", [endpoint]);
  },
});
