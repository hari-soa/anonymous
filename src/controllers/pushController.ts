import { RequestHandler } from "express";
import { toPublicKeyDto } from "../dtos/publicKeyDto";
import { PushService } from "../services/pushService";

export const createPushController = (service: PushService) => {
  const showPublicKey: RequestHandler = (_request, response) => {
    response.json(toPublicKeyDto(service.publicKey));
  };

  const subscribe: RequestHandler = async (request, response) => {
    await service.subscribe(request.body);
    response.status(204).end();
  };

  return { showPublicKey, subscribe };
};
