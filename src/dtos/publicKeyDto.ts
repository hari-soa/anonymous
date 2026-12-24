export type PublicKeyDto = {
  publicKey: string;
};

export const toPublicKeyDto = (publicKey: string): PublicKeyDto => ({ publicKey });
