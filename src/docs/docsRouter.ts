import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";

const SPECIFICATION_PATH = join(process.cwd(), "openapi.yaml");

export const createDocsRouter = () => {
  const specification = parse(readFileSync(SPECIFICATION_PATH, "utf8"));
  const router = Router();

  router.use("/", swaggerUi.serve, swaggerUi.setup(specification));

  return router;
};
