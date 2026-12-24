import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { toMessageDto } from "../dtos/messageDto";

const WINDOW = 10 * 60 * 1000;

export const PUBLISH_LIMIT = 10;
export const TOTAL_PUBLISH_LIMIT = 100;
export const SUBSCRIBE_LIMIT = 20;

const createLimiter = (limit: number, keyGenerator?: () => string) =>
  rateLimit({
    windowMs: WINDOW,
    limit,
    ...(keyGenerator && { keyGenerator }),
    validate: { trustProxy: false },
    handler: (_request, response) => {
      response.status(429).json(toMessageDto("Too many entries, please come back in a few minutes"));
    },
  });

export const securityHeaders = () => helmet();

export const limitPublishing = () => [
  createLimiter(PUBLISH_LIMIT),
  createLimiter(TOTAL_PUBLISH_LIMIT, () => "everyone"),
];

export const limitSubscribing = () => createLimiter(SUBSCRIBE_LIMIT);
