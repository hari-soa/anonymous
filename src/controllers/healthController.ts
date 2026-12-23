import { RequestHandler } from "express";

export const checkHealth: RequestHandler = (_request, response) => {
  response.json({ status: "ok" });
};
