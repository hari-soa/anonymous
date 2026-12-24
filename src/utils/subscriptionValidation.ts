import { Subscription } from "../model/subscription";
import { HttpError } from "./httpError";

const PUSH_HOSTS = [
  "fcm.googleapis.com",
  "push.services.mozilla.com",
  "push.apple.com",
  "notify.windows.com",
];
const ENDPOINT_MAX_LENGTH = 1000;
const KEY_PATTERN = /^[A-Za-z0-9_+/=-]{8,200}$/;

const isPushService = (value: string) => {
  if (value.length > ENDPOINT_MAX_LENGTH || !URL.canParse(value)) return false;

  const { protocol, hostname, port } = new URL(value);
  const isKnownHost = PUSH_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));

  return protocol === "https:" && port === "" && isKnownHost;
};

const isKey = (value: unknown) => typeof value === "string" && KEY_PATTERN.test(value);

export const parseSubscription = (body: unknown): Subscription => {
  const { endpoint, keys } = (body ?? {}) as Partial<Subscription>;

  if (typeof endpoint !== "string" || !isPushService(endpoint) || !isKey(keys?.p256dh) || !isKey(keys?.auth)) {
    throw new HttpError(400, "This subscription is not valid");
  }

  return { endpoint, keys: { p256dh: keys!.p256dh, auth: keys!.auth } };
};
