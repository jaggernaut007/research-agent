import { MessageBus } from "../messageBus";

export interface Agent {
  name: string;
  description: string;
  shouldRespond(messageBus: MessageBus): Promise<boolean>;
  run(messageBus: MessageBus): Promise<void>;
}
