import { RequestHandler } from "express";
import { HEALTHY } from "../dtos/healthDto";

export const checkHealth: RequestHandler = (_request, response) => {
  response.json(HEALTHY);
};
