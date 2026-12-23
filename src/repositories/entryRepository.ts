import { Pool } from "pg";
import { Entry, NewEntry } from "../model/entry";

type EntryRow = {
  id: number;
  title: string;
  content: string;
  created_at: Date;
};

export type EntryRepository = {
  findNewest: (before: number | null, limit: number) => Promise<Entry[]>;
  create: (entry: NewEntry) => Promise<Entry>;
};

const toEntry = (row: EntryRow): Entry => ({
  id: row.id,
  title: row.title,
  content: row.content,
  createdAt: row.created_at,
});

export const createEntryRepository = (pool: Pool): EntryRepository => ({
  findNewest: async (before, limit) => {
    const { rows } = await pool.query<EntryRow>(
      `SELECT id, title, content, created_at
       FROM entries
       WHERE $1::INTEGER IS NULL OR id < $1::INTEGER
       ORDER BY id DESC
       LIMIT $2`,
      [before, limit],
    );

    return rows.map(toEntry);
  },

  create: async ({ title, content }) => {
    const { rows } = await pool.query<EntryRow>(
      `INSERT INTO entries (title, content)
       VALUES ($1, $2)
       RETURNING id, title, content, created_at`,
      [title, content],
    );

    return toEntry(rows[0]);
  },
});
