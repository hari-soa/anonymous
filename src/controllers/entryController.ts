import { RequestHandler } from "express";
import { EntryModel } from "../models/entry";
import { parseCursor, parseNewEntry } from "../validators/entryValidation";

export const createEntryController = (model: EntryModel) => {
  const listEntries: RequestHandler = async (request, response) => {
    const cursor = parseCursor(request.query.before);

    if (typeof cursor === "string") {
      response.status(400).json({ message: cursor });
      return;
    }

    response.json(await model.list(cursor));
  };

  const publishEntry: RequestHandler = async (request, response) => {
    const entry = parseNewEntry(request.body);

    if (typeof entry === "string") {
      response.status(400).json({ message: entry });
      return;
    }

    response.status(201).json(await model.create(entry));
  };

  return { listEntries, publishEntry };
};
