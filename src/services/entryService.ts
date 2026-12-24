import { toEntryDto, toEntryListDto } from "../dtos/entryDto";
import { EntryRepository } from "../repositories/entryRepository";
import { parseCursor, parseNewEntry } from "../utils/entryValidation";

export const PAGE_SIZE = 20;

export const createEntryService = (
  repository: EntryRepository,
  announce: () => Promise<void> = async () => {},
) => ({
  listEntries: async (before: unknown) => {
    const found = await repository.findNewest(parseCursor(before), PAGE_SIZE + 1);
    const entries = found.slice(0, PAGE_SIZE);
    const hasMore = found.length > PAGE_SIZE;

    return toEntryListDto(entries, hasMore ? entries[entries.length - 1].id : null);
  },

  publishEntry: async (body: unknown) => {
    const entry = await repository.create(parseNewEntry(body));

    announce().catch((error) => console.error("Notifications failed", error.message));

    return toEntryDto(entry);
  },
});

export type EntryService = ReturnType<typeof createEntryService>;
