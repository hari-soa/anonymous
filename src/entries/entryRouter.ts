import { Router } from "express";
import { EntryRepository } from "./entry";
import { parseCursor, parseNewEntry } from "./entryValidation";

export const createEntryRouter = (repository: EntryRepository) => {
  const router = Router();

  router.get("/", async (request, response) => {
    const cursor = parseCursor(request.query.before);

    if (typeof cursor === "string") {
      response.status(400).json({ message: cursor });
      return;
    }

    response.json(await repository.list(cursor));
  });

  router.post("/", async (request, response) => {
    const entry = parseNewEntry(request.body);

    if (typeof entry === "string") {
      response.status(400).json({ message: entry });
      return;
    }

    response.status(201).json(await repository.create(entry));
  });

  return router;
};
