import express from "express";
import { createSwaggerHandlers } from "./config/swagger";
import { createEntryController } from "./controllers/entryController";
import { checkHealth } from "./controllers/healthController";
import { handleError } from "./middlewares/errorHandler";
import { EntryRepository } from "./repositories/entryRepository";
import { createEntryService } from "./services/entryService";

const BODY_LIMIT = "1mb";

export const createApp = (repository: EntryRepository) => {
  const app = express();
  const { listEntries, publishEntry } = createEntryController(createEntryService(repository));

  app.disable("x-powered-by");
  app.use(express.json({ limit: BODY_LIMIT }));

  app.get("/health", checkHealth);
  app.get("/entries", listEntries);
  app.post("/entries", publishEntry);
  app.use("/docs", createSwaggerHandlers());
  app.use(handleError);

  return app;
};
