import { Entry } from "../model/entry";

export type EntryDto = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
};

export type EntryListDto = {
  entries: EntryDto[];
  nextCursor: number | null;
};

export const toEntryDto = ({ id, title, content, createdAt }: Entry): EntryDto => ({
  id,
  title,
  content,
  createdAt: createdAt.toISOString(),
});

export const toEntryListDto = (entries: Entry[], nextCursor: number | null): EntryListDto => ({
  entries: entries.map(toEntryDto),
  nextCursor,
});
