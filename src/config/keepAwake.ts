export const KEEP_AWAKE_INTERVAL = 14 * 60 * 1000;

const ping = async (url: string) => {
  try {
    await fetch(url);
  } catch (error) {
    console.error("Keep awake ping failed", error);
  }
};

export const startKeepAwake = (publicUrl: string) => {
  if (!publicUrl) return null;

  return setInterval(() => ping(`${publicUrl}/health`), KEEP_AWAKE_INTERVAL);
};
