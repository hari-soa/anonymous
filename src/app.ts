import express from "express";
import { createSwaggerHandlers } from "./config/swagger";
import { createEntryController } from "./controllers/entryController";
import { checkHealth } from "./controllers/healthController";
import { createPushController } from "./controllers/pushController";
import { handleError } from "./middlewares/errorHandler";
import { limitPublishing, limitSubscribing, securityHeaders } from "./middlewares/security";
import { EntryRepository } from "./repositories/entryRepository";
import { createEntryService } from "./services/entryService";
import { PushService } from "./services/pushService";

const BODY_LIMIT = "1mb";

export const createApp = (repository: EntryRepository, push?: PushService) => {
  const app = express();
  const { listEntries, publishEntry } = createEntryController(
    createEntryService(repository, push?.notifyAll),
  );

  app.set("trust proxy", true);
  app.use(securityHeaders());
  app.use(express.json({ limit: BODY_LIMIT }));

  app.get("/health", checkHealth);
  app.get("/entries", listEntries);
  app.post("/entries", limitPublishing(), publishEntry);
  if (push) {
    const { showPublicKey, subscribe } = createPushController(push);

    app.get("/push/key", showPublicKey);
    app.post("/push/subscriptions", limitSubscribing(), subscribe);
  }

  app.use("/docs", createSwaggerHandlers());
  app.use(handleError);

  return app;
};
