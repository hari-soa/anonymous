import { NewEntry } from "../model/entry";
import { HttpError } from "./httpError";

export const TITLE_MAX_LENGTH = 120;

const CURSOR_MAX_VALUE = 2147483647;

const cleanText = (value: unknown) =>
  typeof value === "string" ? value.replaceAll("\u0000", "") : "";

export const parseNewEntry = (body: unknown): NewEntry => {
  const fields = (body ?? {}) as Record<string, unknown>;
  const title = cleanText(fields.title).trim();
  const content = cleanText(fields.content).trimEnd();

  if (!title) throw new HttpError(400, "A title is required");
  if ([...title].length > TITLE_MAX_LENGTH) {
    throw new HttpError(400, `The title is limited to ${TITLE_MAX_LENGTH} characters`);
  }
  if (!content) throw new HttpError(400, "Some content is required");

  return { title, content };
};

export const parseCursor = (value: unknown): number | null => {
  if (value === undefined) return null;

  const cursor = Number(value);
  const isValid = Number.isInteger(cursor) && cursor > 0 && cursor <= CURSOR_MAX_VALUE;

  if (!isValid) throw new HttpError(400, "The cursor must be a positive integer");

  return cursor;
};
