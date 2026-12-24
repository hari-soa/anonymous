export type Subscription = {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
};

export type PushKeys = {
  publicKey: string;
  privateKey: string;
};
