import { describe, expect, it } from "vitest";
import { readEnvironment } from "../src/config/environment";

describe("readEnvironment", () => {
  it("uses local defaults without SSL", () => {
    const environment = readEnvironment({});

    expect(environment.port).toBe(4000);
    expect(environment.database.host).toBe("localhost");
    expect(environment.database.ssl).toBe(false);
  });

  it("enables SSL for a remote database", () => {
    const environment = readEnvironment({ DB_HOST: "example.neon.tech", PORT: "10000" });

    expect(environment.port).toBe(10000);
    expect(environment.database.ssl).toBe(true);
  });
});
