import { NewEntry } from "../models/entry";

export const TITLE_MAX_LENGTH = 120;

const CURSOR_MAX_VALUE = 2147483647;

const cleanText = (value: unknown) =>
  typeof value === "string" ? value.replaceAll("\u0000", "") : "";

export const parseNewEntry = (body: unknown): NewEntry | string => {
  const fields = (body ?? {}) as Record<string, unknown>;
  const title = cleanText(fields.title).trim();
  const content = cleanText(fields.content).trimEnd();

  if (!title) return "A title is required";
  if ([...title].length > TITLE_MAX_LENGTH) return `The title is limited to ${TITLE_MAX_LENGTH} characters`;
  if (!content) return "Some content is required";

  return { title, content };
};

export const parseCursor = (value: unknown): number | null | string => {
  if (value === undefined) return null;

  const cursor = Number(value);
  const isValid = Number.isInteger(cursor) && cursor > 0 && cursor <= CURSOR_MAX_VALUE;

  return isValid ? cursor : "The cursor must be a positive integer";
};
