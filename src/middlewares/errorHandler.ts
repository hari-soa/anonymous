import { ErrorRequestHandler } from "express";
import { toMessageDto } from "../dtos/messageDto";

export const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
  const status = error.status ?? 500;
  const message = status < 500 ? error.message : "Something went wrong";

  if (status >= 500) console.error(error);

  response.status(status).json(toMessageDto(message));
};
