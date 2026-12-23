import express, { ErrorRequestHandler } from "express";
import { createDocsRouter } from "./docs/docsRouter";
import { EntryRepository } from "./entries/entry";
import { createEntryRouter } from "./entries/entryRouter";

const BODY_LIMIT = "1mb";

const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
  const status = error.status ?? 500;
  const message = status < 500 ? error.message : "Something went wrong";

  if (status >= 500) console.error(error);

  response.status(status).json({ message });
};

export const createApp = (repository: EntryRepository) => {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: BODY_LIMIT }));

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });
  app.use("/entries", createEntryRouter(repository));
  app.use("/docs", createDocsRouter());
  app.use(handleError);

  return app;
};
