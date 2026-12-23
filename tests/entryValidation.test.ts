import { describe, expect, it } from "vitest";
import { parseCursor, parseNewEntry, TITLE_MAX_LENGTH } from "../src/utils/entryValidation";

describe("parseNewEntry", () => {
  it("trims the title and keeps the indentation of the content", () => {
    expect(parseNewEntry({ title: "  Today ", content: "  dear diary\n\n" })).toEqual({
      title: "Today",
      content: "  dear diary",
    });
  });

  it.each([undefined, {}, { title: "Today" }, { content: "Hello" }, { title: 1, content: 2 }])(
    "refuses %j",
    (body) => {
      expect(() => parseNewEntry(body)).toThrow();
    },
  );

  it("refuses a title that is too long", () => {
    const title = "a".repeat(TITLE_MAX_LENGTH + 1);

    expect(() => parseNewEntry({ title, content: "Hello" })).toThrow();
  });
});

describe("parseCursor", () => {
  it("accepts a missing or positive cursor", () => {
    expect(parseCursor(undefined)).toBeNull();
    expect(parseCursor("12")).toBe(12);
  });

  it.each(["0", "-1", "abc", "1.5", "99999999999"])("refuses %s", (value) => {
    expect(() => parseCursor(value)).toThrow();
  });
});
