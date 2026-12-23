import { readFileSync } from "node:fs";
import { join } from "node:path";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";

const SPECIFICATION_PATH = join(process.cwd(), "docs", "openapi.yaml");

export const createSwaggerHandlers = () => {
  const specification = parse(readFileSync(SPECIFICATION_PATH, "utf8"));

  return [...swaggerUi.serve, swaggerUi.setup(specification)];
};
