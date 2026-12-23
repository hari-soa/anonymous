import { Router } from "express";
import { createEntryController } from "../controllers/entryController";
import { EntryModel } from "../models/entry";

export const createEntryRoutes = (model: EntryModel) => {
  const { listEntries, publishEntry } = createEntryController(model);
  const router = Router();

  router.get("/", listEntries);
  router.post("/", publishEntry);

  return router;
};
