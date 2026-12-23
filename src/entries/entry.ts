export type NewEntry = {
  title: string;
  content: string;
};

export type Entry = NewEntry & {
  id: number;
  createdAt: string;
};

export type EntryList = {
  entries: Entry[];
  nextCursor: number | null;
};

export type EntryRepository = {
  list: (before: number | null) => Promise<EntryList>;
  create: (entry: NewEntry) => Promise<Entry>;
};
