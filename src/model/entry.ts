export type NewEntry = {
  title: string;
  content: string;
};

export type Entry = NewEntry & {
  id: number;
  createdAt: Date;
};
