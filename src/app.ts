import express from "express";
import { checkHealth } from "./controllers/healthController";
import { handleError } from "./middlewares/errorHandler";
import { EntryModel } from "./models/entry";
import { createDocsRoutes } from "./routes/docsRoutes";
import { createEntryRoutes } from "./routes/entryRoutes";

const BODY_LIMIT = "1mb";

export const createApp = (model: EntryModel) => {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: BODY_LIMIT }));

  app.get("/health", checkHealth);
  app.use("/entries", createEntryRoutes(model));
  app.use("/docs", createDocsRoutes());
  app.use(handleError);

  return app;
};
