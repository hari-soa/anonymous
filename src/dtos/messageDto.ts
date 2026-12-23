export type MessageDto = {
  message: string;
};

export const toMessageDto = (message: string): MessageDto => ({ message });
