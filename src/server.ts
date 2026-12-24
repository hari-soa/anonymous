import webpush from "web-push";
import { createApp } from "./app";
import { applySchema, createPool } from "./db/database";
import { readEnvironment } from "./config/environment";
import { startKeepAwake } from "./config/keepAwake";
import { createEntryRepository } from "./repositories/entryRepository";
import { createPushRepository } from "./repositories/pushRepository";
import { createPushService } from "./services/pushService";

const startServer = async () => {
  const { port, publicUrl, database } = readEnvironment(process.env);
  const pool = createPool(database);

  await applySchema(pool);

  const pushRepository = createPushRepository(pool);
  const keys = await pushRepository.keepKeys(webpush.generateVAPIDKeys());
  const push = createPushService(pushRepository, keys);

  createApp(createEntryRepository(pool), push).listen(port, () => {
    console.log(`Journal API listening on port ${port}`);
    startKeepAwake(publicUrl);
  });
};

startServer().catch((error) => {
  console.error("The server could not start", error);
  process.exit(1);
});
