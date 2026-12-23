import { Pool } from "pg";
import { Entry, EntryRepository } from "./entry";

export const PAGE_SIZE = 20;

type EntryRow = {
  id: number;
  title: string;
  content: string;
  created_at: Date;
};

const toEntry = (row: EntryRow): Entry => ({
  id: row.id,
  title: row.title,
  content: row.content,
  createdAt: row.created_at.toISOString(),
});

export const createEntryRepository = (pool: Pool): EntryRepository => ({
  list: async (before) => {
    const { rows } = await pool.query<EntryRow>(
      `SELECT id, title, content, created_at
       FROM entries
       WHERE $1::INTEGER IS NULL OR id < $1::INTEGER
       ORDER BY id DESC
       LIMIT $2`,
      [before, PAGE_SIZE + 1],
    );
    const entries = rows.slice(0, PAGE_SIZE).map(toEntry);
    const hasMore = rows.length > PAGE_SIZE;

    return { entries, nextCursor: hasMore ? entries[entries.length - 1].id : null };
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
