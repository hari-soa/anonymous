import { RequestHandler } from "express";
import { EntryService } from "../services/entryService";

export const createEntryController = (service: EntryService) => {
  const listEntries: RequestHandler = async (request, response) => {
    response.json(await service.listEntries(request.query.before));
  };

  const publishEntry: RequestHandler = async (request, response) => {
    response.status(201).json(await service.publishEntry(request.body));
  };

  return { listEntries, publishEntry };
};
