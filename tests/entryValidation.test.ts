import { describe, expect, it } from "vitest";
import { parseCursor, parseNewEntry, TITLE_MAX_LENGTH } from "../src/validators/entryValidation";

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
      expect(typeof parseNewEntry(body)).toBe("string");
    },
  );

  it("refuses a title that is too long", () => {
    const title = "a".repeat(TITLE_MAX_LENGTH + 1);

    expect(typeof parseNewEntry({ title, content: "Hello" })).toBe("string");
  });
});

describe("parseCursor", () => {
  it("accepts a missing or positive cursor", () => {
    expect(parseCursor(undefined)).toBeNull();
    expect(parseCursor("12")).toBe(12);
  });

  it.each(["0", "-1", "abc", "1.5", "99999999999"])("refuses %s", (value) => {
    expect(typeof parseCursor(value)).toBe("string");
  });
});
